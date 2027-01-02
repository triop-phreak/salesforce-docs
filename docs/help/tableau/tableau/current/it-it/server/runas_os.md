---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28a1465172edf89cbc7f3e4afc48001a55b2638980d6251afb9221d65533563a
title: Abilitare l’account servizio Esegui come a comportarsi come il sistema operativo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/it-it/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75d78ec8b6f704a66576e7cfcfbdc8bdab194e91ef584c1213315b8e82ef4f33
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Passa al contenuto principale](#main-content)

# Abilitare l’account servizio Esegui come a comportarsi come il sistema operativo

Per utilizzare la delega Kerberos con Tableau Server, devi configurare l’account servizio Esegui come in modo che si comporti come il sistema operativo in ogni nodo di Tableau Server.

1. Nel computer che esegue Tableau Server, seleziona Start > Pannello di controllo > Strumenti di amministrazione > Criteri di sicurezza locali.
2. Nella finestra Criteri di sicurezza locali, espandi Criteri locali, fai clic su Assegnazioni dei diritti utente e quindi fai clic con il pulsante destro del mouse su Comportati come il sistema operativo e scegli Proprietà.
    
    ![Nella finestra Criteri di sicurezza locali vengono visualizzate le impostazioni Assegnazione dei diritti utente, con l'impostazione “Comportati come il sistema operativo” evidenziata.](/tableau/current/it-it/server/it-it/Img/runas_os.png)
3. Nella finestra delle proprietà del comportamento come parte del sistema operativo, fai clic su Aggiungi utente o gruppo.
4. Digita lo `<domain>\<username>` per l’account servizio Esegui come di Tableau Server (ad esempio: `MYCOMPANY\tableau_server`), quindi fai clic su Controlla nomi.
5. Quando l’account si risolve correttamente, viene sottolineato. Fai clic su OK.
6. Fai clic su OK per chiudere le finestre dei Criteri di sicurezza locali.