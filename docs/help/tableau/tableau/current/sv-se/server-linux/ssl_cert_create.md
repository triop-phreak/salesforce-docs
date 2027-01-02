---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe48b31229050130cb55d78683b0846e1b229d5e03041e9a091e0978d87dec03
title: "Exempel: SSL-certifikat – Skapa nyckel och CSR"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ssl_cert_create.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ssl_cert_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b02d4ef4eb04428550a2e177765beea0e3654a466348127d1f5d7037c7422a63
description: Generate an SSL key and certificate signing request for Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Exempel: SSL-certifikat – Skapa nyckel och CSR

Viktigt: Detta exempel är avsett att ge allmän vägledning för IT-proffs som har erfarenhet av SSL-krav och konfiguration. Proceduren som beskrivs i denna artikel är bara en av många tillgängliga metoder som du kan använda för att generera de filer som krävs. Den process som beskrivs här bör ses som ett exempel och inte som en rekommendation.

* * *

När du konfigurerar Tableau Server att använda SSL-kryptering (Secure Sockets Layer) bidrar detta till att säkerställa att åtkomsten till servern är säker och att data som skickas mellan Tableau Server och Tableau Desktop skyddas.

Letar du efter Tableau Server i Windows? [Exempel: SSL-certifikat – Skapa nyckel och CSR](https://help.tableau.com/current/server/sv-se/ssl_cert_create.htm "Öppnar avsnittet på en ny webbläsarflik").

Tableau Server använder Apache, som inkluderar [OpenSSL](http://www.openssl.org/). Du kan använda OpenSSL-verktyget för att skapa en nyckelfil och en certifikatsigneringsförfrågan (CSR) som sedan kan användas för att erhålla ett signerat SSL-certifikat.

Tableau Server-versionerna 2022.1.17, 2022.3.9, 2023.1.5 till och med 2025.1.x kör OpenSSL 3.1.

**Viktigt:** Från och med versionerna 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) och juni 2025 (Tableau Cloud) använder Tableau OpenSSL 3.4.x och säkerhetsnivå 2.Säkerhetsnivå 2 kräver nycklar på 2 048 bitar eller längre.Alla befintliga säkerhetsnycklar på nivå 1 fungerar inte längre och du måste generera och driftsätta ett nytt nyckelpar.Om du har genererat nycklar med en längd på minst 2 048 bitar, som rekommenderat, behöver du inte vida någon åtgärd.Mer information finns i [Skapa en nyckel](#generate-key).

## Steg för att skapa en nyckel och CSR

För att konfigurera Tableau Server att använda SSL måste du ha ett SSL-certifikat. Utför de här stegen för att erhålla SSL-certifikatet:

1. [Skapa en nyckelfil](#generate-key).
2. [Skapa en certifikatsigneringsförfrågan (CSR)](#generate-csr).
3. [Skicka CSR till en certifikatutfärdare (CA) för att få ett SSL-certifikat](#send-csr).
4. [Använd nyckeln och certifikatet för att konfigurera Tableau Server för att använda SSL](#config-server).

Ytterligare information finns på [sidan med vanliga frågor om SSL](http://httpd.apache.org/docs/2.2/ssl/ssl_faq.html#realcert) på Apache Software Foundations webbplats.

### Konfigurera ett certifikat för flera domännamn

Tableau Server tillåter SSL för flera domäner. För att konfigurera den här miljön måste du ändra OpenSSL-konfigurationsfilen, openssl.conf, och konfigurera ett SAN-certifikat (Subject Alternative Name) på Tableau Server. Se [För SAN-certifikat: ändra OpenSSL-konfigurationsfilen](#san-certs) nedan.

### Skapa en nyckel

Skapa en nyckelfil som kommer att användas för att skapa en certifikatsigneringsförfrågan.

1. Kör följande kommando för att skapa nyckelfilen:
    
    `openssl genrsa -out <yourcertname>.key 4096`
    
    **Obs!**
    
    - Detta kommando använder en nyckellängd på 4 096 bitar. Du bör välja en bitlängd som är minst 2 048 bitar eftersom krypterad kommunikation med en kortare bitlängd är mindre säker. Om inget värde anges används 512 bitar.
    - För att skapa PKCS#1 RSA-nycklar med Tableau Server-versionerna 2021.3.26, 2021.4.21, 2022.1.17, 2022.3.9, 2023.1.5 och senare måste du använda tilläggsalternativet `-traditional` när du kör kommandot `openssl genrsa` baserat på OpenSSL 3.1. Mer information om alternativet finns i [https://www.openssl.org/docs/man3.1/man1/openssl-rsa.html](https://www.openssl.org/docs/man3.1/man1/openssl-rsa.html).

### Skapa en certifikatsigneringsförfrågan att skicka till en certifikatutfärdare

Använd nyckelfilen du skapade i proceduren ovan för att generera certifikatsigneringsförfrågan (CSR). Skicka CSR-certifikatet till en certifikatutfärdare (CA) för att få ett signerat certifikat.

**Viktigt:** Om du vill konfigurera ett SAN-certifikat för att använda SSL för flera domäner måste du först slutföra stegen i [För SAN-certifikat: ändra OpenSSL-konfigurationsfilen](#san-certs) nedan och sedan gå tillbaka hit för att generera en CSR.

1. Kör följande kommando för att skapa en CSR-fil (certifikatsigneringsförfrågan ):
    
    openssl req -new -key yourcertname.key -out yourcertname.csr  -config /opt/tableau/tableau\_server/packages/apache.<version>/conf/openssl.cnf
2. Ange den information som krävs när du blir uppmanad att göra det.
    
    **Obs!** Ange Tableau Server-namnet som **Common Name** (nätverksnamn). Tableau Server-namnet är URL:en som används för att nå Tableau Server. Om du till exempel ansluter till Tableau Server genom att skriva `tableau.example.com` i adressfältet i din webbläsare är `tableau.example.com` nätverksnamnet. Om nätverksnamnet inte är detsamma som servernamnet uppstår fel när en webbläsare eller Tableau Desktop försöker ansluta till Tableau Server.

### Skicka CSR till en certifikatutfärdare för att få ett SSL-certifikat

Skicka CSR till en kommersiell certifikatutfärdare (CA) för att begära det digitala certifikatet. Mer information finns i Wikipedia-artikeln [Certificate authority](http://en.wikipedia.org/wiki/Certificate_authority) och eventuella relaterade artiklar som hjälper dig att bestämma vilken CA som ska användas.

### Använda nyckeln och certifikatet för att konfigurera Tableau Server

När du har både nyckeln och certifikatet från certifikatutfärdaren kan du konfigurera Tableau Server att använda SSL. Stegen listas under [Konfigurera extern SSL](https://help.tableau.com/current/server-linux/sv-se/ssl_config.htm).

## För SAN-certifikat: ändra OpenSSL-konfigurationsfilen

I en standardinstallation av OpenSSL är vissa funktioner inte aktiverade som standard. För att använda SSL med flera domännamn slutför du dessa steg för att ändra **openssl.cnf**\-filen innan du skapar CSR.

1. Gå till Apache **conf**\-mappen för Tableau Server.
    
    Exempel: `/opt/tableau/tableau_server/packages/apache.<version_code>/conf`
2. Öppna **openssl.cnf** i en textredigerare och hitta följande rad: `req_extensions = v3_req`
    
    Den här raden kan kommenterats bort ett nummertecken (#) i början av raden.
    
    ![Koden visar hur man ställer in tillägg som ska läggas till i en certifikatbegäran.](/tableau/current/sv-se/server-linux/sv-se/Img/creating-ssl-cert-and-key1.png)
    
    Om raden har kommenterats bort ändrar du det genom att ta bort **#**\-tecknet och **blanksteget** från radens början.
3. Gå till avsnittet **\[ v3\_req \]** i filen. De första raderna innehåller följande text:
    
    `# Extensions to add to a certificate request   basicConstraints = CA:FALSE   keyUsage = nonRepudiation, digitalSignature, keyEncipherment`
    
    Infoga följande rad efter **keyUsage**\-raden:
    
    `subjectAltName = @alt_names`
    
    Om du skapar ett självsignerat SAN-certifikat gör du följande för att ge behörighet att signera certifikatet:
    
    1. Lägg till `keyCertSign` och `cRLSign` i **keyUsage**\-raden så att den ser ut så här: `keyUsage = nonRepudiation, digitalSignature, keyEncipherment, cRLSign, keyCertSign`
    2. Lägg till följande rad efter **keyUsage**\-raden: `subjectAltName = @alt_names`
4. Ange de domännamn du vill använda med SSL i avsnittet **\[alt\_names\]**.
    
    `DNS.1 = [domain1]   DNS.2 = [domain2]   DNS.3 = [etc]`
    
    Följande bild visar de markerade resultaten, med platshållartexten som ska ersättas med domännamnen.
    
    ![](/tableau/current/sv-se/server-linux/sv-se/Img/creating-ssl-cert-and-key2.png)
5. Spara och stäng filen.
6. Slutför stegen i avsnittet [Skapa en certifikatsigneringsförfrågan att skicka till en certifikatutfärdare](#generate-csr) ovan.