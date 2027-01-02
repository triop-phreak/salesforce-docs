---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5eb5083d7811c50c188e970c6994fa609ec7e362d41a172571928241003346ef
title: Konfigurera SAML med PingOne
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_pingone.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_pingone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f54cb8fbdd07111883d27b5f28340e78decb3040ddb0a275640396eb7be206a
description: Configure PingOne as a SAML identity provider for Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med PingOne

Om du använder PingOne som SAML-identitetsprovider (IdP) så kan du använda informationen i det här ämnet för att konfigurera SAML-autentisering för Tableau Cloud eller Tableau Cloud Manager (TCM).

**Obs!** 

- De här stegen gäller ett program från en utomstående tillverkare och kan ändras utan vår vetskap. Om de steg som beskrivs här inte motsvarar vad du ser med ditt IdP-konto kan du använda de allmänna [konfigurationsstegen för SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#SAML) och i kombination med IdP-dokumentationen.
- Från och med februari 2022 krävs flerfaktorsautentisering (MFA) via er SAML-identitetsprovider (IdP) för enkel inloggning för Tableau.
- Konfigurationsstegen i identitetsprovidern kan vara i en annan ordning än vad du ser i Tableau.

## Steg 1: Komma igång

Gör följande i Tableau Cloud:

1. Logga in på Tableau Cloud\-platsen som platsadministratör och välj Inställningar > Autentisering.
2. På fliken Autentisering klickar du på knappen Ny konfiguration, väljer SAML i listrutan Autentisering och anger sedan ett namn för konfigurationen.
    
    ![Skärmbild av autentiseringsinställningar för Tableau Cloud-plats - sidan för ny konfiguration](/tableau/current/sv-se/online/sv-se/Img/saml_config_site3.png)
    
    **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).

Alternativt kan du göra följande i TCM:

1. Logga in i TCM som molnadministratör och välj Inställningar > Autentisering.
2. Markera kryssrutan Aktivera ytterligare en autentiseringsmetod och välj SAML i listrutan Autentisering.
3. Klicka på listrutan Konfiguration (obligatoriskt).

Gör följande i PingOne:

**Obs!** För TCM använder du ”Tableau Cloud-programmet” i identitetsprovidern för att konfigurera TCM-autentisering.

1. Öppna en ny flik eller ett nytt fönster i webbläsaren, logga in på ditt PingOne-konto och klicka sedan på fliken Applications (Program).
2. I Application Catalog (Programkatalog) söker du efter och väljer Tableau Cloud.
3. Klicka på knappen Setup (Konfiguration), knappen Save & Publish (Spara och publicera) och klicka sedan på länken Download (Ladda ner) bredvid SAML Metadata (SAML-metadata) och spara PingOnes SAML-metadatafil på datorn.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/saml_config_pingone3.png)

## Steg 2: Konfigurera SAML i Tableau Cloud eller TCM

Slutför följande procedur när du har laddat ner SAML-metadatafilen från PingOne enligt beskrivningen i avsnittet ovan.

**För Tableau Cloud**

1. Tillbaka i Tableau Cloud, under 2\. Ladda upp metadata till Tableau, klicka på knappen Välj en fil och går till metadatafilen du laddade ner från ditt PingOne-konto.
2. Fortsätt till Steg 3: Mappa attribut och slutför kvarvarande steg i enlighet med beskrivningen.
3. Under 4\. Välj standard för inbäddade vyer kan du välja hur användare autentiseras till inbäddade vyer.
4. Klicka på knappen Spara och fortsätt.
5. Under 5\. Hämta Tableau Cloud-metadata klickar du på knappen Exportera metadata och sparar Tableau-metadatafilen på datorn.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.

**För TCM**

1. Tillbaka i TCM, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och går till metadatafilen du laddade ner från ditt PingOne-konto.
2. Fortsätt till Steg 3: Matcha kontroller och slutför kvarvarande steg som det beskrivs.
3. Klicka på knappen Spara och fortsätt.
4. Under 4\. Hämta Tableau Cloud-metadata klickar du på knappen Exportera metadata och sparar Tableau-metadatafilen på datorn.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.

## Steg 3. Konfigurera ”Tableau Cloud\-programmet” hos identitetsprovidern

**Obs!** För TCM använder du ”Tableau Cloud-programmet” i identitetsprovidern för att konfigurera TCM-autentisering.

1. I Tableau Cloud-programmet på PingOne-kontot navigerar du till Konfiguration.
2. På sidan 1\. SSO-anvisningar klickar du på Fortsätt till nästa steg.
3. På sidan 2\. Konfigurera din anslutning klickar du på Välj fil för Ladda upp metadata och laddar upp den Tableau Cloud- eller TCM-metadatafil du sparade från Tableau Cloud eller TCM.
4. Klicka på Fortsätt till nästa steg.

När du importerar Tableau Cloud\- eller TCM-metadata som en del av PingOneSAML-konfigurationen tillämpas inte det certifikat som finns inbäddat i metadata på IdP-programdefinitionen. Det kan orsaka följande fel när personer loggar ut från SAML-platsen:

_Det verkar som signeringscertifikatet inte konfigurerats._

### Konfigurera PingOne-certifikatet

Lös utloggningsfelet genom att ladda ner certifikatet från Tableau Cloud eller TCM, konvertera det från DER-kodat till Base-64-kodat och därefter ladda upp det till PingOne.

De här stegen för att konvertera certifikatet är specifika för Windows.

Gör följande i Tableau Cloud:

1. Tillbaka i Tableau Cloud ser du till att SAML är valt och att du är på sidan Ny konfiguration.
2. Under 5\. Hämta Tableau Cloud-metadata klickar du på knappen Ladda ner certifikat för Metod 2: Kopiera metadata och ladda ner certifikat och sparar .cer-filen på datorn.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/saml_config_pingone5.png)

Alternativt kan du göra följande i TCM:

1. Tillbaka i TCM ser du till att SAML är valt och att du är på sidan Autentisering.
2. Under 4\. Hämta Tableau Cloud-metadata klickar du på knappen Ladda ner certifikat för Metod 2: Kopiera metadata och ladda ner certifikat och sparar .cer-filen på datorn.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/saml_config_pingone5.png)

Gör följande på datorn:

1. Dubbelklicka på .cer-filen du laddade ner och klicka på Öppna.
2. I dialogrutan Certifikat väljer du fliken Detaljer och klickar på Kopiera till fil.
3. I certifikatexportguiden gör du följande:
    
    1. Klicka på Nästa på öppningsskärmen och välj Base-64-kodad X.590 (.CER).
    2. Klicka på Nästa och ange namn och plats för den fil du exporterar.
    3. Klicka på Nästa, granska sammanfattningsinformationen och klicka på Avsluta.

Gör följande i PingOne:

1. I PingOne-kontot går du tillbaka till konfigurationssidorna för Tableau Cloud eller TCM.
2. I steg 2. Konfigurera din anslutning, som Verifieringscertifikat klickar du på Välj fil och laddar upp den nya .cer-filen du skapade.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/saml_config_pingone6.png)

## Steg 4: Testa SAML-konfigurationen

Gör följande i PingOne:

- Lägg till en exempelanvändare i PingOne och tilldela den till Tableau Cloud- eller TCM-programmet.

Gör följande i Tableau Cloud:

1. Lägg till den PingOne-användaren i Tableau Cloud för att testa SAML-konfigurationen.
    
    - Information om hur du lägger till användare i Tableau Cloud finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Mer information om att lägga till användare i TCM finns i ämnet [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).
2. Gör _något_ av följande:
    
    - I Tableau Cloud, under 7\. Testa konfiguration, klickar du på knappen Testa konfiguration.
    - I TCM, under 6\. Testa konfiguration, klickar du på knappen Testa konfiguration.

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

## Steg 5: Lägg till ytterligare användare till den SAML-aktiverade Tableau Cloud\-platsen eller TCM

Använd stegen nedan för att lägga till ytterligare användare på platsen. Stegen som beskrivs i det här avsnittet utförs på Tableau Clouds eller TCM:s sida Användare.

1. När du har slutfört stegen ovan går du till sidan Användare från den vänstra rutan.
2. Följ proceduren som beskrivs i följande ämnen:
    
    - [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm) för Tableau Cloud
    - [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm) för TCM.