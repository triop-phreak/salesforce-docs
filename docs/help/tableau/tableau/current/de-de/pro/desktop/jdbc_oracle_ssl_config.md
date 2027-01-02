---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4fecd624d8d2feffe1f0e19a980cb94dbd5783cfb12256a6aa416ca28211d1a
title: Oracle JDBC-Verbindungen mit SSL
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/jdbc_oracle_ssl_config.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/jdbc_oracle_ssl_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adb46e6702e0c95fc9f5431bdd17f2ea0ef76c4e7aa288c374874490218450c6
description: Configure one-way and two-way SSL for Oracle JDBC connections in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Oracle JDBC-Verbindungen mit SSL

Aktivieren Sie das Kontrollkästchen **SSL erfordern**, wenn Sie eine Verbindung zu einem SSL-Server (Security Socket Layer) herstellen.

Ab 2020.2 verwendet Oracle einen JDBC-Connector. Wenn Ihre Oracle-Datenquelle für die Verwendung der einseitigen oder zweiseitigen SSL-Authentifizierung konfiguriert ist, können Sie die entsprechenden Zertifikate bzw. Schlüssel zum Herstellen einer Verbindung einschließen.

## "SSL erfordern"

Wenn für Ihre Verbindung eine SSL-Authentifizierung, gehen Sie wie folgt vor:

1. Klicken Sie im Dialogfeld "Connector" auf "SSL erfordern".
    
    ![Dialogfeld „SSL-Zertifikat konfigurieren“ mit der Aufforderung, ein öffentliches SSL-Zertifikat auszuwählen. ](/tableau/current/de-de/pro/desktop/de-de/Img/examples_oracle_req_ssl.png)
2. Konfigurieren Sie SSL entsprechend Ihrer Verbindung:
    - Wenn Sie selbstsignierte Zertifikate oder ein Zertifikat aus einer privaten Zertifizierungsstelle verwenden, müssen Sie möglicherweise die Vertrauensstellung für einseitige SSL-Verbindungen konfigurieren. Siehe [Konfigurieren von einseitigem SSL für Oracle](#Configur).
    - Wenn Sie zweiseitige SSL-Verbindungen verwenden, müssen Sie Ihre Client-Schlüssel konfigurieren. Siehe [Konfigurieren von zweiseitigem SSL](#Configur2).

## Konfigurieren von einseitigem SSL für Oracle

Informationen zum Konfigurieren der Vertrauensstellung für Ihr Server-Zertifikat finden Sie in den allgemeinen Anweisungen für JDBC-Connectors: [Konfigurieren von einseitigem SSL für JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_ssl_config.htm).

Wenn Sie Eigenschaftendateien zum Konfigurieren der Vertrauensstellung verwenden, verwenden Sie die folgenden Eigenschaften für den Oracle JDBC-Treiber.

javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
javax.net.ssl.trustStoreType=JKS  
javax.net.ssl.trustStorePassword=_password_

**Hinweis:** Um eine Arbeitsmappe in Tableau Server zu veröffentlichen, müssen sowohl die Tableau Desktop\- als auch die Tableau Server-Computer über Kopien derselben Oracle-Eigenschaftendatei und der Datei "truststore.jks" verfügen.

## Konfigurieren zweiseitiger SSL-Verbindungen

Es gibt zwei Optionen zum Konfigurieren der zweiseitigen SSL-Unterstützung mit einer Oracle-Verbindung:

- [Einbetten von Client-Zertifikaten und privaten Schlüsseln in die Datenquelle](#Embed)
- [Verwenden einer Eigenschaftendatei zum Konfigurieren des Client-Zertifikats und des privaten Schlüssels](#Properties)

### Option 1: Einbetten von Client-Zertifikaten und privaten Schlüsseln in die Datenquelle

So betten Sie ein SSL-Zertifikat, ein Client-Zertifikat und einen Client-Schlüssel ein:

1. Führen Sie die Schritte unter [Konfigurieren von einseitigem SSL für Oracle](#Configur) zum Konfigurieren der Server-Vertrauensstellung durch, falls erforderlich
2. Klicken Sie auf **Client-Zertifikat>>**.
    
    ![Dialogfeld „SSL-Zertifikat konfigurieren“ mit der Aufforderung, ein öffentliches SSL-Zertifikat auszuwählen. ](/tableau/current/de-de/pro/desktop/de-de/Img/examples_oracle_req_ssl.png)
3. Geben Sie die Speicherorte für das Client-Zertifikat und den Client-Schlüssel an.  
    Das Zertifikat und der private Schlüssel sollten im unverschlüsselten PEM-Format vorliegen. In den Anweisungen weiter unten in diesem Dokument finden Sie Vorschläge zum Konvertieren in das richtige Format.
    
    ![Dialogfeld „SSL-Zertifikat konfigurieren“ mit der Aufforderung, ein öffentliches SSL-Zertifikat auszuwählen.  Die Option „Benutzerdefiniertes SSL-Zertifikat“ ist ausgewählt und der Cursor befindet sich im Feld „Client-Zertifikat“.](/tableau/current/de-de/pro/desktop/de-de/Img/examples_oracle_ssl_cert_294x244.png)

### Option 2: Verwenden einer Eigenschaftendatei zum Konfigurieren des Client-Zertifikats und des privaten Schlüssels

So verwenden Sie eine Eigenschaftendatei für die Zertifikats- und Schlüsselkonfiguration:

1. Ändern Sie die Datei "oracle.properties", um die Einstellungen für den Schlüsselspeicher und den Vertrauensspeicher widerzuspiegeln. Verwenden Sie als Beispiel Folgendes. Ersetzen Sie "My\_Folder" durch den Speicherort Ihrer Dateien und "<password>" durch Ihr eigenes Kennwort. Pfade unter OSX und Linux benötigen nur ein einziges "/" als Trennzeichen.
    
    javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
    javax.net.ssl.trustStoreType=JKS  
    javax.net.ssl.trustStorePassword=<password>  
    javax.net.ssl.keyStore=C:\\\\My\_Folder\\\\keystore.jks  
    javax.net.ssl.keyStoreType=JKS  
    javax.net.ssl.keyStorePassword=_password_
2. Speichern Sie "oracle.properties" im Ordner "<Document>\\MyTableau Respository\\Datasources".
3. Kopieren Sie "oracle.properties", "truststore.jks" und "keystore.jks" auf den Tableau Server-Computer. Dadurch kann die Arbeitsmappe auf Tableau Server veröffentlicht werden.

Mit dieser Methode müssen Sie keine Zertifikate und Schlüssel über das SSL-Dialogfeld hochladen. Klicken Sie stattdessen einfach auf **SSL erfordern**. Dies bewirkt, dass der Oracle JDBC-Connector die Speicherorte des Schlüssel- und des Vertrauensspeichers aus der Datei "oracle.properties" liest.

### Veröffentlichen einer Arbeitsmappe

Um eine Arbeitsmappe in Tableau Server zu veröffentlichen, stellen Sie sicher, dass Folgendes zutrifft:

- Wenn Sie eine Eigenschaftendatei verwenden, befinden sich auf den Tableau Desktop\- und den Tableau Server-Computern Kopien derselben Oracle-Eigenschaftendateien "truststore.jks" und "keystore.jks".
- Der Server verwendet denselben Oracle JDBC-Connector wie der Tableau Desktop\-Computer.
- Wenn Sie die Option zur [Einbettung](#Embed) verwendet haben, wählen Sie beim Veröffentlichen die Option "Kennwort einbetten".

## Konvertieren von Schlüsselformaten

Es gibt mehrere Formate zum Speichern von SSL-Schlüsseln, einschließlich:

- Oracle Wallet
- JKS: Verwenden Sie dieses Format, wenn Sie die SSL-Vertrauensstellung mithilfe von Eigenschaftendateien konfigurieren möchten.
- PEM: Verwenden Sie dieses Format, wenn Sie die Schlüssel mithilfe der Tableau-Schnittstelle in die Datenquelle einbetten möchten.

Im Folgenden finden Sie einige vorgeschlagene Befehle, die Sie in der Eingabeaufforderung eingeben können, um Schlüssel in das richtige Format zu konvertieren. Weitere Informationen finden Sie in der Oracle-Dokumentation.

So exportieren Sie ein Server-Zertifikat aus einem Oracle Wallet in eine PEM-Datei:

orapki wallet export -wallet wallet\_location -dn certificate\_dn -cert output\_certificate\_filename.pem

So exportieren Sie Server-Zertifikat und Client-Schlüssel aus einem Oracle Wallet zu JKS:

orapki wallet pkcs12\_to\_jks -wallet ./ -pwd mypasswd -jksKeyStoreLoc ./ewalletK.jks -jksKeyStorepwd _password_ -jksTrustStoreLoc ./ewalletT.jks -jksTrustStorepwd _password_

So exportieren Sie Server-Zertifikate mit "keytool" und "openssl" aus dem JKS-Vertrauensspeicher in eine PEM-Datei:

1. Exportieren Sie das JKS-Format in das PKCS12-Format:
    
    keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
2. Rufen Sie die PEM-Datei aus PKCS12 ab:
    
    openssl pkcs12 -in truststore.p12 -out serverca.pem

So exportieren Sie Server-Zertifikat und Client-Schlüssel mit "keytool" und "openssl" aus dem JKS-Vertrauensspeicher in eine PEM-Datei:

1. Exportieren Sie das Zertifikat wie folgt aus dem Vertrauensspeicher.
    1. Exportieren Sie das JKS-Format in das PKCS12-Format:
        
        keytool -importkeystore -srckeystore truststore.jks -destkeystore truststore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. Rufen Sie die PEM-Datei aus PKCS12 ab:
        
        openssl pkcs12 -in truststore.p12 -out serverca.pem
2. Exportieren Sie den Client-Schlüssel und das Client-Zertifikat wie folgt aus dem Schlüsselspeicher.
    1. Verwenden Sie "keytool", um das JKS-Format in das PCKS12-Format umzuwandeln:
        
        keytool.exe -importkeystore -srckeystore keystore.jks -destkeystore keystore.p12 -srcstoretype JKS -deststoretype PKCS12 -srcstorepass "_password_" -deststorepass "_password_"
    2. Verwenden Sie OpenSSL, um das Client-Zertifikat zu exportieren:
        
        openssl pkcs12 -in keystore.p12 -nokeys -out clientcert.pem
    3. Verwenden Sie OpenSSL, um den Client-Schlüssel zu exportieren:
        
        openssl pkcs12 -in keystore.p12 -nocerts -out clientkeyEncrypted.pem
    4. Verwenden Sie OpenSSL, um die verschlüsselte Version in das PKCS8-Format umzuwandeln:
        
        openssl pkcs8 -topk8 -nocrypt -in clientkeyEncrypted.pem -out clientkey.pem

### Siehe auch

- [Konfigurieren von SSL für JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_ssl_config.htm): Allgemeinere Informationen zur Installation vertrauenswürdiger SSL-Zertifikate für JDBC-Verbindungen.