---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5b054ee7053c73aa2b250a7f426beaed6805cc186c972d10fb5d197d3f41d6b
title: Konfigurera SSL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 308997a65d9221040ea7811b3fce437645bf57925cefd6195e15679b4ea23331
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SSL

Alternativt kan du konfigurera SSL-kryptering (Secure Socket Layer) för att ansluta Tableau Desktop och Prep Builder till en server som använder SSL. Du behöver se till att det nödvändiga rotcertifikatet är installerat på datorn där Tableau Desktop och Prep är installerade.

**Viktigt:** Tableau uppgraderar från OpenSSL 3.1.0 till OpenSSL 3.4.0. Den här förändringen sker i juni 2025 för Tableau Cloud och version 2025.2.0 för Tableau Desktop och Prep. Tableau Server börjar använda OpenSSL 3.4.0 i version 2025.3. Den här förändringen är viktig, eftersom OpenSSL 3.4.0 som standard använder säkerhet på nivå 2, vilket kräver nycklar med 2 048 eller fler bitar. Tableau har rekommenderat nycklar med den här längden i flera år, men om du väljer att använda säkerhet på nivå 1 måste du generera och distribuera nya nyckelpar. Om du har genererat och använt nycklar med 2 048 bitar eller fler enligt rekommendationen behöver du inte göra något. Mer information om hur du genererar nycklar finns i [Generera en SSL-nyckel](https://help.tableau.com/current/server/sv-se/ssl_cert_create.htm#generate-a-key) i Tableau Server-hjälpen.

Hör din IT-avdelning eller systemadministratör för att slutföra dessa steg.

Information om hur du konfigurerar Tableau Server till att använda SSL-kryptering finns i [Konfigurera extern SSL](https://help.tableau.com/current/server/sv-se/ssl_config.htm).

## Konfigurera SSL för Tableau Desktop och Tableau Prep Builder

**Windows**

1. Kopiera certifikatfilen (.crt) till datorn som kör Tableau Desktop eller Tableau Prep Builder.
2. Dubbelklicka på certifikatfilen, klicka på Installera certifikat och sedan på **Nästa**.
3. Välj Placera alla certifikat i följande lagring.
    
    Bläddra för att välja Betrodda rotcertifikatutfärdare och klicka sedan på OK > Nästa > Slutför.
4. Kontrollera att SSL-certifikatkedjefilen är konfigurerad i Tableau Server.
5. Vänta tills certifikatet har importerats klart och klicka sedan på OK.
6. Kontrollera att det inte finns några dubbla certifikat för Tableau Server CA i Windows certifikatlager.
    
    1. I Startmenyn skriver du `certmgr` och öppnar sedan Hantera datorcertifikat.
    2. Navigera till Betrodda rotcertifikatutfärdare > Certifikat.
    3. Om det finns dubbla certifikat för Tableau Server öppnar du vart och ett och kontrollerar serienumret i fliken Information.
    4. Ta bort alla Tableau Server-certifikat med serienummer som inte matchar rätt Tableau Server-certifikat.
    5. Följ steg 3 och 4 för eventuella dubbla Tableau Server-certifikat i Mellanliggande certifikatutfärdare > Certifikat.

**Mac**

1. Kontrollera att SSL-certifikatkedjefilen är konfigurerad i Tableau Server.
2. Lägg till rotcertifikatet i datorns nyckelkedja för att säkerställa att certifikatutfärdaren är betrodd av datorn. Mer information finns i [Lägg till certifikat till en nyckelkedja med Keychain Access på Ma](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) på Apples supportwebbplats.
    
    **Ansvarsfriskrivning:** Vi gör vårt bästa för att länkarna till externa webbplatser ska vara korrekta, aktuella och relevanta, men Tableau kan inte garantera att sidor som hanteras av andra leverantörer är uppdaterade och korrekta. Kontakta den externa platsen om du har frågor om innehållet där.