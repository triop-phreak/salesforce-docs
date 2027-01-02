---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6279a7efc1d2a00abd6ffe55dec24cc84f772da6d13e92dccd4d005d3a167b0
title: Abilitare l’account servizio Esegui come a comportarsi come il sistema operativo
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1b2f591496b12efa1e78ea052cf469341f09752f53707ae1abff710c0176d61
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Passa al contenuto principale](#main-content)

# Abilitare l’account servizio Esegui come a comportarsi come il sistema operativo

Per utilizzare la delega Kerberos con Tableau Server, devi configurare l’account servizio Esegui come in modo che si comporti come il sistema operativo in ogni nodo di Tableau Server.

1. Nel computer che esegue Tableau Server, seleziona Start > Pannello di controllo > Strumenti di amministrazione > Criteri di sicurezza locali.
2. Nella finestra Criteri di sicurezza locali, espandi Criteri locali, fai clic su Assegnazioni dei diritti utente e quindi fai clic con il pulsante destro del mouse su Comportati come il sistema operativo e scegli Proprietà.
    
    ![Nella finestra Criteri di sicurezza locali vengono visualizzate le impostazioni Assegnazione dei diritti utente, con l'impostazione “Comportati come il sistema operativo” evidenziata.](/tableau/next/it-it/server/it-it/Img/runas_os.png)
3. Nella finestra delle proprietà del comportamento come parte del sistema operativo, fai clic su Aggiungi utente o gruppo.
4. Digita lo `<domain>\<username>` per l’account servizio Esegui come di Tableau Server (ad esempio: `MYCOMPANY\tableau_server`), quindi fai clic su Controlla nomi.
5. Quando l’account si risolve correttamente, viene sottolineato. Fai clic su OK.
6. Fai clic su OK per chiudere le finestre dei Criteri di sicurezza locali.