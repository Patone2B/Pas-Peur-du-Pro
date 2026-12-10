#!/usr/bin/env python3
"""Intégration non destructive dans une copie locale du dépôt original."""
import argparse, re, shutil
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('depot',type=Path);a=p.parse_args();root=a.depot.resolve();index=root/'index.html';source=Path(__file__).resolve().parent/'paspeur-v2'
if not index.is_file() or not (root/'main.js').is_file(): raise SystemExit('Dépôt original attendu : index.html et main.js manquants.')
s=index.read_text(encoding='utf-8'); marker='<!-- PASPEUR-V2 -->'
if marker in s: raise SystemExit('Mise à jour déjà intégrée.')
# Correspond aux balises observées sur la branche main le 10/12/2026.
s,n=re.subn(r'<div\s+id="Inteligence_Artificiel"\s+class="content">.*?<div\s+id="mistralAnswer"[^>]*>\s*</div>\s*</div>\s*</div>', '',s,flags=re.S|re.I)
if n!=1: raise SystemExit('Bloc Mistral différent du dépôt consulté; aucune modification effectuée.')
s,n=re.subn(r'<button\b[^>]*onclick="showContent\(\'Inteligence_Artificiel\'\)"[^>]*>.*?</button>','<a class="round-button blue" href="paspeur-v2/#ia">IA locale</a>',s,flags=re.S)
if n!=1: raise SystemExit('Bouton IA introuvable; aucune modification effectuée.')
s=re.sub(r'<script\b[^>]*src="ai-mistral\.js"[^>]*>\s*</script>','',s,flags=re.I)
s=re.sub(r'<p>\s*Mistral AI est disponible gratuitement sur PasPeurduPro\.\s*</p>','',s,flags=re.I)
s=re.sub(r'<button\b[^>]*onclick="showContent\(\'setup\'\)"[^>]*>.*?</button>','<a class="round-button blue" href="paspeur-v2/#config">PasPeur Config</a>',s,flags=re.S)
nav=marker+'\n<div class="button-container" aria-label="Nouveautés anniversaire">'+''.join(f'<a class="round-button blue" href="paspeur-v2/#{k}">{v}</a>' for k,v in [('tools','Toolbox'),('academy','Academy'),('compare','Comparateur'),('repair','Repair'),('lab','Lab')])+'</div>\n<p><a href="paspeur-v2/">Découvrir PasPeurduPro 2.0</a></p>\n'
s,n=re.subn(r'(<div\s+id="infoBar"[^>]*>\s*</div>)',lambda m:m.group(0)+'\n'+nav,s,count=1)
if n!=1: raise SystemExit('Barre info introuvable; aucune modification effectuée.')
backup=root.parent/(root.name+'-index-avant-v2.html');target=root/'paspeur-v2'
if backup.exists() or target.exists(): raise SystemExit('Sauvegarde ou dossier cible déjà présent. Vérifier avant de continuer.')
shutil.copy2(index,backup);shutil.copytree(source,target);index.write_text(s,encoding='utf-8');print('Intégré. Sauvegarde hors dépôt :',backup);print('Retirer manuellement les fonctions Mistral et leurs secrets après revue. Ne pas supprimer les autres fonctions.')
