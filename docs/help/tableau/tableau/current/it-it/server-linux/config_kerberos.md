---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f238418ebd8e85fd50b6e6115620531feca4f6fe26feb21c008dc0fa501b65a0
title: Configurare Kerberos
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6edabb6af9a40e4cc10a282ab8eadfc0831ad1fce847ca72b97a9e8b9c93a1b
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Passa al contenuto principale](#main-content)

# Configurare Kerberos

Puoi configurare Tableau Server per l’utilizzo di Kerberos. Questo ti consente di fornire un’esperienza di autenticazione unica (SSO) in tutte le applicazioni della tua organizzazione. Prima di configurare Tableau Server per Kerberos, verifica che l’ambiente soddisfi i [Requisiti Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_requ.htm).

**Nota:** la delega vincolata Kerberos per il servizio SSOTableau Server non è supportata. (La delega vincolata per le origini dati è supportata.) Per ulteriori informazioni, consulta autenticazione unica (SSO) in [Requisiti Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_requ.htm).

Per configurare Kerberos, devi innanzitutto abilitare Kerberos e quindi specificare un file keytab per l’autenticazione dell’utente. Il file keytab specificato deve essere configurato con il nome del provider di servizi per Tableau Server per l’autenticazione dell’utente. Se utilizzi l’autenticazione Kerberos per le origini dati, tali credenziali devono essere incluse nel singolo file keytab che verrà specificato durante la configurazione di Kerberos in Tableau Server.

Come parte del piano di ripristino di emergenza, è consigliabile conservare un backup del file keytab in una posizione sicura all’esterno di Tableau Server. Il file keytab aggiunto a Tableau Server verrà archiviato e distribuito ad altri nodi dal Servizio file client. Tuttavia, il file non viene memorizzato in un formato recuperabile. Vedi [Servizio file client di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_cfs.htm).

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic su Identità e accesso utente nella scheda Configurazione, quindi fai clic su Metodo di autenticazione.
3. In Metodo di autenticazioneseleziona Kerberos nel menu a discesa.
4. In Kerberos selezion Attiva Kerberos per autenticazione unica (SSO).
5. Per copiare il file keytab sul server, fai clic su Seleziona file e quindi sfoglia alla ricerca del file sul computer.
    
    ![Screenshot della configurazione di Kerberos](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-kerberos.png)
6. Dopo aver immesso le informazioni di configurazione, fai clic su Salva modifiche in sospeso.
7. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
8. Fai clic su Applica modifiche e riavvia.

1. Copia il file keytab sul computer che esegue Tableau Server ed esegui il seguente comando per impostare le autorizzazioni nel file:
    
    `chmod 644 "/path/keytab_file"`
    
    Se Tableau Server è in esecuzione in un sistema di distribuzione raggruppato, dovrai distribuire manualmente il file keytab a ogni nodo e quindi impostare le autorizzazioni. Copia il file keytab nella stessa directory in ogni nodo del raggruppamento. Dopo che hai copiato il file keytab in ogni nodo e hai impostato i permessi sul file, esegui i seguenti comandi TSM su un nodo. La configurazione verrà propagata a ogni nodo.
2. Digita il comando seguente per specificare il percorso e il nome del file keytab:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Digita il comando seguente per abilitare Kerberos:
    
    `tsm authentication kerberos enable`
4. Esegui `tsm pending-changes apply` per applicare le modifiche.
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

## Confermare la configurazione SSO

Dopo il riavvio di Tableau Server, effettua il test della configurazione Kerberos da un browser su un computer diverso digitando il nome del Tableau Server nella finestra URL:

![Una finestra vuota del browser Web visualizza “http://tableau\_server” nella barra degli indirizzi.](/tableau/current/it-it/server-linux/it-it/Img/saml_browser.png)

Dovresti essere automaticamente autenticato in Tableau Server.