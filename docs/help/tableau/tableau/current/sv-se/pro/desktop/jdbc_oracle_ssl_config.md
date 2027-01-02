---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fe8b40862d4f5ca6b7caefefb2c7f599b510cd1d0bf29e57c04802dd4f613eb
title: Oracle JDBC-anslutningar med SSL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/jdbc_oracle_ssl_config.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/jdbc_oracle_ssl_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 780ac8f49c6597f7b8dd86222bc5695ca3fd39e80ae62e13938ca850a75f78e6
description: Configure one-way and two-way SSL for Oracle JDBC connections in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Oracle JDBC-anslutningar med SSL

Om du ansluter till en SSL-server (lager för säkerhetsuttag), markera kryssrutan **Kräv SSL** .

Från och med 2020.2 använder Oracle en JDBC-kontakt. Om din Oracle-datakälla är konfigurerad att använda SSL-envägs- eller tvåvägsautentisering kan du inkludera lämpliga certifikat och/eller nycklar för att ansluta.

## Kräv SSL

Om din anslutning kräver SSL, gör följande:

1. Klicka på **Kräv SSL** i anslutningsdialogrutan.
    
    ![Dialogrutan Konfigurera SSL-certifikat med en uppmaning om att välja ett offentligt SSL-certifikat. ](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_oracle_req_ssl.png)
2. Konfigurera SSL lämplig för din anslutning:
    - Om du använder självsignerade certifikat eller ett certifikat signerat av en privat CA, kan du behöva konfigurera förtroende för enkelriktade SSL-anslutningar. [Se Konfigurera enkelriktad SSL för Oracle](#Configur).
    - Om du använder tvåvägs-SSL måste du konfigurera dina klientnycklar. Se [Konfigurera tvåvägs-SSL](#Configur2).

## Konfigurera enkelriktad SSL för Oracle

För att konfigurera förtroende för ditt servercertifikat, se allmänna instruktioner för JDBC-anslutningar här: [Konfigurera enkelriktad SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm).

Om du väljer att använda egenskapsfiler för att konfigurera förtroende, använd sedan följande egenskaper för Oracle JDBC-drivrutinen.

javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
javax.net.ssl.trustStoreType=JKS  
javax.net.ssl.trustStorePassword=_password_

**Obs!** För att publicera en arbetsbok till Tableau Server måste både Tableau Desktop\- och Tableau Server-datorerna ha kopior av samma Oracle-egenskapsfil och truststore.jks-fil.

## Konfigurera tvåvägs-SSL

Det finns två alternativ för att konfigurera stöd för tvåvägs-SSL med en Oracle-anslutning:

- [Bädda in klientcertifikat och privat nyckel i datakällan](#Embed)
- [Använd en egenskapsfil för att konfigurera klientcertifikat och privat nyckel](#Properties)

### Alternativ 1: Bädda in klientcertifikat och privat nyckel i datakällan

Så här bäddar du in SSL-certifikat, klientcertifikat och klientnyckel:

1. Följ stegen i [Konfigurera enkelriktad SSL för Oracle](#Configur) för att konfigurera serverförtroende, om det behövs.
2. Klicka på **Klientcertifikat >>**.
    
    ![Dialogrutan Konfigurera SSL-certifikat med en uppmaning om att välja ett offentligt SSL-certifikat. ](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_oracle_req_ssl.png)
3. Ange platser för klientcertifikat och klientnyckel.  
    Certifikatet och den privata nyckeln ska vara i okrypterat PEM-format. Se anvisningar senare i detta dokument för förslag på hur du konverterar till rätt format.
    
    ![Dialogrutan Konfigurera SSL-certifikat med en uppmaning om att välja ett offentligt SSL-certifikat.  Alternativet Anpassat SSL-certifikat är valt och markören är i fältet Klientcertifikat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_oracle_ssl_cert_294x244.png)

### Alternativ 2: Använd en egenskapsfil för att konfigurera klientcertifikat och privat nyckel

Så här använder du en egenskapsfil för konfiguration av certifikat och nycklar:

1. Ändra filen oracle.properties så att den återspeglar inställningarna för nyckelarkiv och förtroendelagring. Använd följande exempel. Se till att ersätta ”Min\_Mapp” med platsen för dina filer och ”<lösenord>” med ditt eget lösenord. Sökvägar på OSX och Linux behöver bara ett enda ”/” för att separera.
    
    javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
    javax.net.ssl.trustStoreType=JKS  
    javax.net.ssl.trustStorePassword=<password>  
    javax.net.ssl.keyStore=C:\\\\My\_Folder\\\\keystore.jks  
    javax.net.ssl.keyStoreType=JKS  
    javax.net.ssl.keyStorePassword=_password_
2. Spara oracle.properties i mappen <Document>\\MyTableau Respository\\Datasources.
3. Kopiera oracle.properties, truststore.jks och keystore.jks till datorn med Tableau Server. Detta gör att arbetsboken kan publiceras på Tableau Server.

Om du använder den här metoden behöver du inte ladda upp certifikat och nycklar via SSL-dialogrutan. Klicka istället på **Kräv SSL**. Detta gör att Oracle JDBC-anslutningen läser platserna för nyckelarkiv och förtroendelagring från oracle.properties-filen.

### Publicera en arbetsbok

För att publicera en arbetsbok till Tableau Server, se till att följande stämmer:

- Om du använder en egenskapsfil har både Tableau Desktop\- och Tableau Server-datorerna kopior av samma Oracle-egenskapsfil, truststore.jks och keystore.jks.
- Servern använder samma Oracle JDBC-anslutning som Tableau Desktop\-datorn.
- Om du använde alternativet [inbäddning](#Embed) väljer du alternativet ”bädda in lösenord” när du publicerar.

## Konvertera nyckelformat

Det finns flera format för lagring av SSL-nycklar, inklusive:

- Oracle Wallet
- JKS – Använd det här formatet om du vill konfigurera SSL-förtroende med hjälp av egenskapsfiler.
- PEM – Använd det här formatet om du vill bädda in nycklarna i datakällan med hjälp av Tableau-gränssnittet.

Här följer några förslag på kommandon som du kan skriva på kommandoradstolken för att konvertera nycklarna till rätt format. Se dokumentationen till Oracle för mer information.

Så här exporterar du servercertifikat från Oracle Wallet till PEM-fil:

orapki wallet export -wallet wallet\_location -dn certificate\_dn -cert output\_certificate\_filename.pem

Så här exporterar du servercertifikat och klientnycklar från Oracle Wallet till JKS:

orapki wallet pkcs12\_to\_jks -wallet ./ -pwd mypasswd -jksKeyStoreLoc ./ewalletK.jks -jksKeyStorepwd _password_ -jksTrustStoreLoc ./ewalletT.jks -jksTrustStorepwd _password_

För att exportera servercertifikat från JKS förtroendelagring till PEM-fil med hjälp av nyckelverktyg och OpenSSL:

1. Exportera JKS-format till PKCS12-format:
    
    keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass ”_password_” -deststorepass ”_password_”
2. Hämta PEM-filen från PKCS12:
    
    openssl pkcs12 -in truststore.p12 -out serverca.pem

För att exportera servercertifikat och klientnycklar från JKS förtroendelagring till PEM-fil med hjälp av nyckelverktyg och OpenSSL:

1. Exportera certifikatet från förtroendelagring enligt följande.
    1. Exportera JKS-format till PKCS12-format:
        
        keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass ”_password_” -deststorepass ”_password_”
    2. Hämta PEM-filen från PKCS12:
        
        openssl pkcs12 -in truststore.p12 -out serverca.pem
2. Exportera klientnyckeln och klientcertifikatet från nyckelarkivet enligt följande.
    1. Använd nyckelverktyget för att omvandla JKS-format till PCKS12-format:
        
        keytool.exe -importkeystore -srckeystore keystore.jks -destkeystore keystore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass ”_password_” -deststorepass ”_password_”
    2. Använd OpenSSL för att exportera klientcertifikatet:
        
        openssl pkcs12 -in keystore.p12 -nokeys -out clientcert.pem
    3. Använd OpenSSL för att exportera klientnyckeln:
        
        openssl pkcs12 -in keystore.p12 -nocerts -out clientkeyEncrypted.pem
    4. Använd OpenSSL för att omvandla den krypterade versionen till PKCS8-format:
        
        openssl pkcs8 -topk8 -nocrypt -in clientkeyEncrypted.pem -out clientkey.pem

### Se även

- [Konfigurera SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm) – Mer allmän information om installation av pålitliga SSL-certifikat för JDBC-anslutningar.