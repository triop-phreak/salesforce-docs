---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47882c4f46defac132a5d62c0bb5b1257bf6fe20987e1dd240b84422158c712a
title: Configurare le operazioni del codice prodotto con il proxy di inoltro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/it-it/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d781f3113150f154c8599f409fdbd7fd69444d39bbf959453ed70cb06a401b27
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[Passa al contenuto principale](#main-content)

# Configurare le operazioni del codice prodotto con il proxy di inoltro

Se il computer dove è installato Tableau Server è stato configurato per connettersi con un server proxy di inoltro, devi eseguire la procedura descritta in questo argomento per attivare, aggiornare o disattivare i codici prodotto per Tableau Server.

In alternativa, puoi attivare il codice prodotto offline, vedi [Attivare Tableau Server offline](https://help.tableau.com/current/server/it-it/activate_off.htm).

Per accedere e successivamente configurare le informazioni sul codice prodotto per l’installazione di Tableau Server, il servizio di Windows e il **Controller di amministrazione di Tableau Server** devono essere eseguiti con l’account di servizio Esegui come. Per il normale funzionamento, questo servizio viene eseguito come l’account di sistema Servizio di rete. Questa procedura descrive come specificare l’account di servizio Esegui in qualità di account temporaneo utilizzato per accedere al servizio **Controller di amministrazione di Tableau Server**. Dopo aver eseguito correttamente l’operazione del codice prodotto, devi ripristinare le credenziali di accesso all’account di sistema Servizio di rete.

## Prima di iniziare

- Se stai facendo girare una versione distribuita di Tableau Server, esegui la procedura descritta in questo argomento nel nodo iniziale del cluster.
- Per eseguire questa procedura, devi conoscere il nome e la password dell’account di servizio Esegui come. Consulta [Modificare l’account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas_acct.htm).
- Esamina la configurazione del proxy di inoltro. Le procedure descritte in seguito riguardano le organizzazioni che hanno configurato il proxy di inoltro utilizzando le "Proprietà Internet" sul computer Windows in cui viene eseguito Tableau Server. Consulta [Configurazione di proxy e servizi di bilanciamento del carico per Tableau Server](https://help.tableau.com/current/server/it-it/proxy.htm).

## Fase 1: verifica la configurazione del proxy

1. Accedi al computer in cui è installato o sarà installato Tableau Server.
2. Apri la finestra di dialogo Impostazioni di rete locale (LAN). (Un modo rapido per accedere a questa finestra di dialogo è quello di cercare `Internet Options` nel menu Start di Windows. Nella finestra di dialogo Proprietà Internet, fai clic sulla scheda Connessioni, quindi su Impostazioni LAN.)
3. In Server proxyverifica che l’opzione Utilizza un server proxy per la LAN sia selezionata e che l’indirizzo e la porta del server proxy siano stati specificati.
    
    ![Finestra di dialogo con le opzioni per la configurazione di una rete locale.](/tableau/current/it-it/server/it-it/Img/proxy_forward_ie_lan_settings_config.png)

## Fase 2: modifica temporaneamente l’account di accesso al servizio Controller di amministrazione di Tableau Server

1. Accedi allo stesso computer verificato nel Fase 1.
2. Apri Microsoft Management Console Servizi (computer locale). Un modo rapido per accedere a questa console consiste nel cercare `Services` nel menu Start di Windows.
3. Fai clic con il pulsante destro del mouse su **Controller di amministrazione di Tableau**, quindi fai clic su Proprietà. Nella pagina **Proprietà controller di amministrazione di Tableau Server**, fai clic sulla scheda Accedi.
4. Nella scheda Accedi sostituisci `Network Service` con l’account di servizio Esegui come. Immetti la password, quindi fai clic su OK.
5. In Microsoft Management Console Servizi (computer locale), fai clic con il pulsante destro del mouse su **Controller di amministrazione di Tableau Server**, quindi fai clic su Ripristina.

## Fase 3: modifica temporaneamente l’account di accesso al servizio di attivazione di Tableau Server

**Nota:** questo passaggio si applica alle versioni 2023.1.3 o successiva, 2022.3.7 o successiva, 2022.1.15 o successiva. A partire da queste versioni, il servizio di attivazione viene installato anche se si utilizza il metodo di attivazione legacy.

1. Accedi allo stesso computer verificato nel Fase 1.
2. Apri Microsoft Management Console. Un modo rapido per accedere a questa console consiste nel cercare `Services` nel menu Start di Windows.
3. Fai clic con il pulsante destro del mouse su **Servizio di attivazione di Tableau Server**, quindi fai clic su Proprietà.
4. Nella pagina **Proprietà servizio attivazione di Tableau Server** fai clic sulla scheda Accedi.
5. Nella scheda Accedi sostituisci `Local System account` con l’account di servizio Esegui come. Immetti la password, quindi fai clic su OK.
6. In Microsoft Management Console Servizi (computer locale) fai clic con il pulsante destro del mouse su **Servizio di attivazione di Tableau Server**, quindi fai clic su Riavvia.

## Fase 4: attiva, aggiorna o disattiva i codici prodotto di Tableau

Mentre il controller di amministrazione di Tableau Server viene eseguito con l’account di servizio Esegui come, puoi attivare, aggiornare o disattivare il codice prodotto di Tableau.

- Per attivarlo come parte del processo di installazione, vedi [Attivare e registrare Tableau Server](https://help.tableau.com/current/server/it-it/activate.htm).
- Per aggiornare un codice prodotto, vedi [Aggiornare la data di scadenza e gli attributi del codice prodotto](https://help.tableau.com/current/server/it-it/license_refresh.htm).
- Per disattivare un codice prodotto, vedi [Disattivazione delle licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMDeactivate).

## Fase 5: ripristina l’account di accesso al Servizio di rete (controller di amministrazione)

Dopo aver completato l’operazione del codice prodotto, devi ripristinare l’account di accesso per il controller di amministrazione di Tableau Server all’account `Network Service`.

Ripristina l’account di accesso per il controller di amministrazione:

1. Apri Microsoft Management Console Servizi (computer locale).
2. Fai clic con il pulsante destro del mouse su **Controller di amministrazione di Tableau**, quindi fai clic su Proprietà. Nella pagina **Proprietà controller di amministrazione di Tableau Server**, fai clic sulla scheda Accedi.
3. Nella scheda Accedi, fai clic sul pulsante Sfoglia.
4. Nella finestra di dialogo Seleziona utente, immetti `Network Service` e quindi fai clic su OK per risolvere il nome e ritornare alla scheda Accedi.
5. Nella scheda Accedi, cancella le password dall’account `Network Service` e fai clic su OK.
6. In Microsoft Management Console Servizi (computer locale), fai clic con il pulsante destro del mouse su **Controller di amministrazione di Tableau Server**, quindi fai clic su Ripristina.

## Fase 6: ripristina l’account di accesso su quello di sistema locale (servizio di attivazione)

Se hai modificato l’account di accesso per il servizio di attivazione di Tableau Server (Fase 3 descritto in precedenza), dopo aver completato l’operazione relativa al codice prodotto, devi impostare nuovamente l’account di accesso su quello `Network Service`.

Ripristina l’account di accesso per il servizio di attivazione:

1. Apri Microsoft Management Console Servizi (computer locale).
2. Fai clic con il pulsante destro del mouse su **Servizio di attivazione di Tableau Server**, quindi fai clic su Proprietà.
3. Nella pagina Proprietà servizio attivazione di Tableau Server fai clic sulla scheda Accedi.
4. Nella scheda Accedi seleziona Account di sistema locale e fai clic su OK.
5. In Microsoft Management Console Servizi (computer locale) fai clic con il pulsante destro del mouse su **Servizio di attivazione di Tableau Server**, quindi fai clic su Riavvia.