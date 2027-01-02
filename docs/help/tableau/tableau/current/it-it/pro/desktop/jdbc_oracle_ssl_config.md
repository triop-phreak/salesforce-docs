---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e36288824419e56deaa4073aebf262e03717d599ff71943700dd3826f9dffd2a
title: Connessioni JDBC Oracle con SSL
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/jdbc_oracle_ssl_config.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/jdbc_oracle_ssl_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0990eb157b3bdde03c480f847342112d5ef84872d672fab90e1cd47bb1f1e09
description: Configure one-way and two-way SSL for Oracle JDBC connections in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Connessioni JDBC Oracle con SSL

Se ti stai connettendo a un server SSL (Security Socket Layer), seleziona la casella di controllo **Richiedi SSL**.

A partire dalla versione 2020.2, Oracle utilizza un connettore JDBC. Se l’origine dati Oracle è configurata per l’utilizzo dell’autenticazione SSL unidirezionale o bidirezionale, puoi includere i certificati e/o la chiave appropriati per la connessione.

## Richiedere SSL

Se la connessione richiede SSL, procedi come segue:

1. Nella finestra di dialogo del connettore, fai clic su Richiedi SSL.
    
    ![Finestra di dialogo Configura certificato SSL con un prompt per la selezione di un certificato SSL pubblico. ](/tableau/current/it-it/pro/desktop/it-it/Img/examples_oracle_req_ssl.png)
2. Configura SSL nel modo appropriato per la connessione:
    - Se utilizzi certificati autofirmati o un certificato firmato da un’autorità di certificazione privata, potrebbe essere necessario configurare l’attendibilità per le connessioni SSL unidirezionali. Vedi [Configurare SSL unidirezionale per Oracle](#Configur).
    - Se utilizzi SSL bidirezionale, sarà necessario configurare le chiavi client. Vedi [Configurare SSL bidirezionale](#Configur2).

## Configurare SSL unidirezionale per Oracle

Per configurare l’attendibilità per il certificato server, consulta le istruzioni generali per i connettori JDBC disponibili in: [Configurare SSL unidirezionale per le connessioni JDBC](https://help.tableau.com/current/pro/desktop/it-it/jdbc_ssl_config.htm).

Se decidi di utilizzare i file di proprietà per configurare l’attendibilità, usa le seguenti proprietà per il driver JDBC Oracle.

javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
javax.net.ssl.trustStoreType=JKS  
javax.net.ssl.trustStorePassword=_password_

**Nota:** per pubblicare una cartella di lavoro in Tableau Server, sia i computer Tableau Desktop che i computer Tableau Server devono disporre di copie dello stesso file delle proprietà Oracle e del file truststore.jks.

## Configurare SSL bidirezionale

Sono disponibili due opzioni per configurare il supporto SSL bidirezionale con una connessione Oracle:

- [Incorporare i certificati client e la chiave privata nell’origine dati](#Embed)
- [Utilizzare un file di proprietà per configurare il certificato client e la chiave privata](#Properties)

### Opzione 1: incorporare i certificati client e la chiave privata nell’origine dati

Per incorporare un certificato SSL, un certificato client e una chiave client:

1. Segui i passaggi descritti in [Configurare SSL unidirezionale per Oracle](#Configur) per configurare l’attendibilità del server, se necessario.
2. Fai clic su **Certificato client >>**.
    
    ![Finestra di dialogo Configura certificato SSL con un prompt per la selezione di un certificato SSL pubblico. ](/tableau/current/it-it/pro/desktop/it-it/Img/examples_oracle_req_ssl.png)
3. Specifica i percorsi del certificato client e della chiave client.  
    Il certificato e la chiave privata devono essere in formato PEM non crittografato. Consulta le istruzioni riportate più avanti in questo documento per suggerimenti sulla conversione nel formato corretto.
    
    ![Finestra di dialogo Configura certificato SSL con un prompt per la selezione di un certificato SSL pubblico.  L’opzione per il certificato SSL personalizzato è selezionata e il cursore si trova nel campo Cert client.](/tableau/current/it-it/pro/desktop/it-it/Img/examples_oracle_ssl_cert_294x244.png)

### Opzione 2: utilizzare un file di proprietà per configurare il certificato client e la chiave privata

Per utilizzare un file di proprietà per la configurazione del certificato e della chiave:

1. Modifica il file oracle.properties in modo da riflettere le impostazioni dell’archivio chiavi e dell’archivio attendibilità. Utilizza quanto segue come esempio. Assicurati di sostituire "My\_Folder" con la posizione dei file e "<password>" con la tua password. I percorsi su OSX e Linux richiedono una sola barra "/" come separatore.
    
    javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
    javax.net.ssl.trustStoreType=JKS  
    javax.net.ssl.trustStorePassword=<password>  
    javax.net.ssl.keyStore=C:\\\\My\_Folder\\\\keystore.jks  
    javax.net.ssl.keyStoreType=JKS  
    javax.net.ssl.keyStorePassword=_password_
2. Salva oracle.properties nella cartella <Document>\\MyTableau Respository\\Datasources.
3. Copia oracle.properties, truststore.jks e keystore.jks nel computer Tableau Server. In questo modo, viene consentita la pubblicazione della cartella di lavoro in Tableau Server.

Se utilizzi questo metodo, non devi caricare i certificati e la chiave tramite la finestra di dialogo SSL. Fai invece clic su **Richiedi SSL**. In questo modo, il connettore JDBC Oracle legge i percorsi dell’archivio chiavi e dell’archivio attendibilità dal file oracle.properties.

### Pubblicare una cartella di lavoro

Per pubblicare una cartella di lavoro in Tableau Server, assicurati che siano vere le seguenti condizioni:

- Se usi un file di proprietà, entrambi i computer Tableau Desktop e Tableau Server dispongono di copie dello stesso file delle proprietà Oracle, truststore.jks e keystore.jks.
- Il server utilizza lo stesso connettore Oracle JDBC del computer Tableau Desktop.
- Se hai utilizzato l’opzione di [incorporamento](#Embed), seleziona l’opzione "Incorpora password" durante la pubblicazione.

## Convertire i formati delle chiavi

Esistono diversi formati per l’archiviazione delle chiavi SSL, tra cui:

- Oracle Wallet
- JKS - Utilizza questo formato se desideri configurare l’attendibilità SSL tramite i file di proprietà.
- PEM - Utilizza questo formato se desideri incorporare le chiavi nell’origine dati tramite l’interfaccia di Tableau.

Di seguito sono riportati alcuni comandi consigliati che puoi digitare al prompt della riga di comando per convertire le chiavi nel formato corretto. Per maggiori dettagli, consulta la documentazione di Oracle.

Per esportare un certificato server da Oracle Wallet in un file PEM:

orapki wallet export -wallet posizione\_wallet -dn dn\_certificato -cert output\_certificate\_filename.pem

Per esportare il certificato server e le chiavi client da Oracle Wallet in formato JKS:

orapki wallet pkcs12\_to\_jks -wallet ./ -pwd mypasswd -jksKeyStoreLoc ./ewalletK.jks -jksKeyStorepwd _password_ -jksTrustStoreLoc ./ewalletT.jks -jksTrustStorepwd _password_

Per esportare il certificato server dall’archivio attendibilità JKS in un file PEM utilizzando keytool e OpenSSL:

1. Esporta il formato JKS nel formato PKCS12:
    
    keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
2. Ottieni il file PEM da PKCS12:
    
    openssl pkcs12 -in truststore.p12 -out serverca.pem

Per esportare il certificato server e le chiavi client dall’archivio attendibilità JKS in un file PEM utilizzando keytool e OpenSSL:

1. Esporta il certificato dall’archivio attendibilità nel modo seguente.
    1. Esporta il formato JKS nel formato PKCS12:
        
        keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. Ottieni il file PEM da PKCS12:
        
        openssl pkcs12 -in truststore.p12 -out serverca.pem
2. Esporta la chiave client e il certificato client dall’archivio chiavi nel modo seguente.
    1. Utilizza keytool per trasformare il formato JKS nel formato PCKS12:
        
        keytool.exe -importkeystore -srckeystore keystore.jks -destkeystore keystore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. Utilizza OpenSSL per esportare il certificato client:
        
        openssl pkcs12 -in keystore.p12 -nokeys -out clientcert.pem
    3. Utilizza OpenSSL per esportare la chiave client:
        
        openssl pkcs12 -in keystore.p12 -nocerts -out clientkeyEncrypted.pem
    4. Utilizza OpenSSL per trasformare la versione crittografata nel formato PKCS8:
        
        openssl pkcs8 -topk8 -nocrypt -in clientkeyEncrypted.pem -out clientkey.pem

### Vedi anche

- [Configurare SSL per le connessioni JDBC](https://help.tableau.com/current/pro/desktop/it-it/jdbc_ssl_config.htm): informazioni più generali sull’installazione di certificati SSL attendibili per le connessioni JDBC.