# Clauto

Pannello desktop per Claude Code. I file da scaricare sono nella sezione **Releases**.

## Mac

1. Scarica `...-mac-arm64.zip` (per i Mac con chip Apple: M1, M2, M3, M4...).
2. Lascialo nella cartella **Download** e fai doppio clic: compare **Clauto**.
3. Apri il **Terminale** (premi ⌘+Spazio, scrivi `Terminale`, premi Invio).
4. Copia tutta questa riga, incollala nel Terminale e premi Invio:

```
[ -d ~/Downloads/Clauto.app ] && rm -rf /Applications/Clauto.app && mv ~/Downloads/Clauto.app /Applications/ && xattr -cr /Applications/Clauto.app && codesign --force --deep --sign - /Applications/Clauto.app && open /Applications/Clauto.app
```
