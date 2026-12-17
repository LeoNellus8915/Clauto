# Clauto

Pannello desktop per Claude Code. I file da scaricare sono nella sezione **Releases**.

## Windows

1. Scarica `Clauto Setup ... .exe` e aprilo.
2. Se compare "Windows ha protetto il PC": **Ulteriori informazioni** → **Esegui comunque**.

## Mac

1. Scarica lo zip giusto (menu Apple → **Informazioni su questo Mac**):
   - chip Apple (M1, M2, M3, M4...): `...-mac-arm64.zip`
   - processore Intel: `...-mac-x64.zip`
2. Lascialo nella cartella **Download** e fai doppio clic: compare **Clauto**.
3. Se Clauto è già aperto, chiudilo (⌘Q).
4. Apri il **Terminale** (premi ⌘+Spazio, scrivi `Terminale`, premi Invio).
5. Copia tutta questa riga, incollala nel Terminale e premi Invio:

```
[ -d ~/Downloads/Clauto.app ] && rm -rf /Applications/Clauto.app && mv ~/Downloads/Clauto.app /Applications/ && xattr -cr /Applications/Clauto.app && codesign --force --deep --sign - /Applications/Clauto.app && open /Applications/Clauto.app
```

La riga sposta Clauto da Download ad Applicazioni (sostituendo la versione vecchia), lo sblocca e lo apre.
Le sessioni e le impostazioni restano. La stessa riga vale anche per gli aggiornamenti.

Se non succede nulla, in Download non c'è un file chiamato esattamente `Clauto`
(per esempio si chiama `Clauto 2`): cancella le copie vecchie e rifai il passo 2.

## Primo avvio

Clauto propone di installare Claude Code e di accedere con il tuo abbonamento Claude (Pro o Max).
