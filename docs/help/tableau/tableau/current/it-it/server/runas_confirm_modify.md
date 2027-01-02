---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfd21e883f2ad5031b4834990567f538cf0d5eaa3a54e2c6592201daa77dd491
title: Verificare le autorizzazioni del registro di sistema
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/it-it/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed02c043f2b2af594ca4de64213422019c0861d4e83a00b73a4a25235bb318db
description: Verify and set registry permissions for the Run As service account.
---
[Passa al contenuto principale](#main-content)

# Verificare le autorizzazioni del registro di sistema

L’account sotto il quale viene eseguito il servizio Tableau Server ha bisogno dell’autorizzazione a modificare il registro di sistema nel computer locale.

In un cluster multi-nodo, le autorizzazioni del registro di sistema vengono concesse solo nel nodo tsm del cluster.

Quando aggiorni l’account servizio Esegui come, TSM configurerà le autorizzazioni del registro di sistema sul computer Tableau per l’account specificato. È improbabile che tu debba applicare tali autorizzazioni manualmente.

Verifica che l’account servizio Esegui come disponga delle autorizzazioni per il ramo del registro di sistema `HKEY_LOCAL_MACHINE\Software\Tableau`. Se l’account specificato come account servizio Esegui come è un membro del gruppo di amministrazione locale o del gruppo di sicurezza Domain Admins, non verrà visualizzato nella pagina Autorizzazioni.

## Autorizzazioni

TSM concede l’autorizzazione di lettura e le seguenti autorizzazioni speciali a questi rami:

- Valore query
- Imposta valore
- Crea subkey
- Enumera subkey
- Notifica
- Scrivi DAC
- Scrivi proprietario
- Leggi controllo

Per visualizzare o modificare le autorizzazioni per le directory del registro di sistema:

1. Apri l’editor del registro di sistema immettendo `regedit` in Esegui di Windows e quindi facendo clic su **OK**.
2. Nell’editor del registro di sistema, passa alla directory in cui desideri visualizzare o modificare le autorizzazioni. Fai clic sulla directory e quindi scegli **Autorizzazioni**...
3. In Autorizzazioni, nella scheda Sicurezza, seleziona l’account servizio Esegui come, quindi fai clic su **Avanzate**.  
    Se aggiungi l’account servizio Esegui come, fai clic su **Aggiungi** e segui il processo di Windows per aggiungere un account utente alla scheda Sicurezza. Dopo aver aggiunto l’account, seleziona l’account servizio Esegui come e quindi fai clic su **Avanzate**.
4. In Impostazioni di sicurezza avanzate, nella scheda Autorizzazioni, seleziona l’account di servizio Esegui come e quindi fai clic su **Modifica**.
5. Nella voce Autorizzazioni, nelle Autorizzazioni di base, verifica che le **Autorizzazioni di **lettura** e speciali** siano selezionate. Verifica che non sia selezionata l’opzione **Applicare queste autorizzazioni solo a oggetti e/o contenitori all’interno di questo contenitore**.
6. Per visualizzare o modificare le autorizzazioni speciali, fai clic su **Mostra autorizzazioni avanzate**.
7. In Autorizzazioni avanzate, verifica che le autorizzazioni enumerate all’inizio di questo argomento siano selezionate. Verifica che non sia selezionata l’opzione **Applicare queste autorizzazioni solo a oggetti e/o contenitori all’interno di questo contenitore**.
8. Se hai impostato nuove autorizzazioni, fai clic su **OK** nelle diverse finestre per completare l’operazione. Se hai visualizzato le autorizzazioni e non hai modificato alcun elemento, fai clic su **Annulla** per chiudere tutte le finestre.