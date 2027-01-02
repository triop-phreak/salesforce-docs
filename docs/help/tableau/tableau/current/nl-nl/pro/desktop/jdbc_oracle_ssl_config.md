---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5239f5740e4c6b32258e426fdbbead4bf98b31a84f92f3f2635c8a67f11de9f
title: Oracle JDBC-verbindingen met SSL
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/jdbc_oracle_ssl_config.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_oracle_ssl_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b930bd77a2da08045e4a424129fe4a77bcf4cd0dd088eb3e6ba505e9ff2956dc
description: Configure one-way and two-way SSL for Oracle JDBC connections in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Oracle JDBC-verbindingen met SSL

Als u verbinding maakt met een SSL-server (Security Socket Layer), schakelt u het selectievakje **SSL vereisen**  in.

Vanaf 2020.2 gebruikt Oracle een JDBC-connector. Als uw Oracle-databron is geconfigureerd voor het gebruik van een- of tweezijdige SSL-verificatie, kunt u de juiste certificaten en/of sleutels opnemen om verbinding te maken.

## SSL vereisen

Als uw verbinding SSL vereist, doet u het volgende:

1. Klik in het connectordialoogvenster op **SSL vereisen**.
    
    ![Het dialoogvenster SSL-certificaat configureren met een prompt om een openbaar SSL-certificaat te selecteren. ](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_oracle_req_ssl.png)
2. Configureer SSL op de juiste manier voor uw verbinding:
    - Als u zelfondertekende certificaten gebruikt, of een certificaat dat door een particuliere CA is ondertekend, moet u mogelijk vertrouwen configureren voor eenzijdige SSL-verbindingen. [Zie Eenzijdige SSL voor Oracle configureren](#Configur).
    - Als u tweezijdige SSL gebruikt, moet u uw clientsleutels configureren. Zie [Tweezijdige SSL configureren](#Configur2).

## Eenzijdige SSL voor Oracle configureren

Voor het configureren van vertrouwen voor uw servercertificaat kunt u hier de algemene instructies voor JDBC-connectors raadplegen: [Eenzijdige SSL voor JDBC-verbindingen configureren](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_ssl_config.htm).

Als u besluit eigenschappenbestanden te gebruiken om vertrouwen te configureren, gebruikt u de volgende eigenschappen voor het Oracle JDBC-stuurprogramma.

javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
javax.net.ssl.trustStoreType=JKS  
javax.net.ssl.trustStorePassword=_wachtwoord_

**Opmerking:** Als u een werkmap naar Tableau Server wilt publiceren, moeten zowel de Tableau Desktop\- als de Tableau Server-computer kopieën van hetzelfde Oracle-eigenschappenbestand en truststore.jks-bestand bevatten.

## Tweezijdige SSL configureren

Er zijn twee opties voor het configureren van tweezijdige SSL-ondersteuning met een Oracle-verbinding:

- [Clientcertificaten en privésleutels in de databron insluiten](#Embed)
- [Een eigenschappenbestand gebruiken om het clientcertificaat en de privésleutel te configureren](#Properties)

### Optie 1: Clientcertificaten en privésleutels in de databron insluiten

Een SSL-certificaat, clientcertificaat en clientsleutel insluiten:

1. Volg de stappen in [Eenzijdige SSL voor Oracle configureren](#Configur) om zo nodig serververtrouwen te configureren.
2. Klik op **Clientcertificaat >>**.
    
    ![Het dialoogvenster SSL-certificaat configureren met een prompt om een openbaar SSL-certificaat te selecteren. ](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_oracle_req_ssl.png)
3. Geef de locaties voor het clientcertificaat en de clientsleutel op.  
    Het certificaat en de privésleutel moeten een niet-versleutelde PEM-indeling hebben. Zie de instructies verderop in dit document voor suggesties voor conversie naar de juiste indeling.
    
    ![Het dialoogvenster SSL-certificaat configureren met een prompt om een openbaar SSL-certificaat te selecteren.  De optie Aangepast SSL-certificaat is geselecteerd en de cursor staat in het veld Clientcertificaat.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_oracle_ssl_cert_294x244.png)

### Optie 2: Een eigenschappenbestand gebruiken om het clientcertificaat en de privésleutel te configureren

Een eigenschappenbestand gebruiken voor certificaat- en sleutelconfiguratie:

1. Wijzig het bestand oracle.properties zodanig dat de instellingen voor de sleutelopslag en de vertrouwensopslag overeenkomen. Gebruik het volgende als voorbeeld. Vervang My\_Folder door de locatie van uw bestanden en vervang <password> door uw wachtwoord. Paden op OSX en Linux hebben slechts één / nodig als scheidingsteken.
    
    javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
    javax.net.ssl.trustStoreType=JKS  
    javax.net.ssl.trustStorePassword=<password>  
    javax.net.ssl.keyStore=C:\\\\My\_Folder\\\\keystore.jks  
    javax.net.ssl.keyStoreType=JKS  
    javax.net.ssl.keyStorePassword=_password_
2. Sla oracle.properties op in de map <Document>\\MyTableau Respository\\Datasources.
3. Kopieer oracle.properties, truststore.jks en keystore.jks naar de Tableau Server-computer. Hierdoor kan de werkmap worden gepubliceerd op de Tableau Server.

Als u deze methode gebruikt, hoeft u geen certificaten en sleutels te uploaden via het SSL-dialoogvenster. Klik in plaats daarvan gewoon op **SSL vereisen**. Hierdoor leest de Oracle JDBC-connector de locaties van de sleutelopslag en de vertrouwensopslag uit het bestand oracle.properties.

### Een werkmap publiceren

Voor het publiceren van een werkmap naar Tableau Server moet aan de volgende voorwaarden worden voldaan:

- Als u een eigenschappenbestand gebruikt, moeten zowel de Tableau Desktop\- als de Tableau Server-computer kopieën bevatten van hetzelfde Oracle-eigenschappenbestand, truststore.jks en keystore.jks.
- De server gebruikt dezelfde Oracle JDBC-connector als de Tableau Desktop\-computer.
- Als u de optie [Insluiten](#Embed) hebt gebruikt, selecteert u de optie Wachtwoord insluiten wanneer u publiceert.

## Sleutelindelingen converteren

Er zijn verschillende indelingen voor het opslaan van SSL-sleutels:

- Oracle Wallet
- JKS - Gebruik deze indeling als u SSL-vertrouwen wilt configureren met behulp van eigenschappenbestanden.
- PEM - Gebruik deze indeling als u de sleutels in de databron wilt insluiten met behulp van de Tableau-interface.

Hieronder staan wat suggesties voor opdrachten die u bij de opdrachtregelprompt kunt typen om sleutels naar de juiste indeling te converteren. Zie de Oracle-documentatie voor meer details.

Een servercertificaat van Oracle Wallet naar een PEM-bestand exporteren:

orapki wallet export -wallet wallet\_location -dn certificate\_dn -cert output\_certificate\_filename.pem

Servercertificaten en clientsleutels van Oracle Wallet naar JKS exporteren:

orapki wallet pkcs12\_to\_jks -wallet ./ -pwd mypasswd -jksKeyStoreLoc ./ewalletK.jks -jksKeyStorepwd _password_ -jksTrustStoreLoc ./ewalletT.jks -jksTrustStorepwd _password_

Een servercertificaat uit de JKS-vertrouwensopslag naar een PEM-bestand exporteren met behulp van keytool en OpenSSL:

1. JKS-indeling naar PKCS12-indeling exporteren:
    
    keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
2. PEM-bestand ophalen van PKCS12:
    
    openssl pkcs12 -in truststore.p12 -out serverca.pem

Servercertificaten en clientsleutels uit de JKS-vertrouwensopslag naar een PEM-bestand exporteren met behulp van keytool en OpenSSL:

1. Exporteer het certificaat als volgt uit de vertrouwensopslag.
    1. JKS-indeling naar PKCS12-indeling exporteren:
        
        keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. PEM-bestand ophalen van PKCS12:
        
        openssl pkcs12 -in truststore.p12 -out serverca.pem
2. Exporteer de clientsleutel en het clientcertificaat als volgt uit de sleutelopslag.
    1. Gebruik keytool om de JKS-indeling naar de PCKS12-indeling te transformeren:
        
        keytool.exe -importkeystore -srckeystore keystore.jks -destkeystore keystore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. Gebruik OpenSSL om het clientcertificaat te exporteren:
        
        openssl pkcs12 -in keystore.p12 -nokeys -out clientcert.pem
    3. Gebruik OpenSSL om de clientsleutel te exporteren:
        
        openssl pkcs12 -in keystore.p12 -nocerts -out clientkeyEncrypted.pem
    4. Gebruik OpenSSL om de versleutelde versie naar PKCS8-indeling te transformeren:
        
        openssl pkcs8 -topk8 -nocrypt -in clientkeyEncrypted.pem -out clientkey.pem

### Zie ook

- [SSL configureren voor JDBC-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_ssl_config.htm) - algemenere informatie over het installeren van vertrouwde SSL-certificaten voor JDBC-verbindingen.