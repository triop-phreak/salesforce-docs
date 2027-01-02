---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0876fd4a947cdcb2ae5c442dffaa199266a7d500adaadf17202ab498afdd6cf1
title: Konfigurera SAML med Okta
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_okta.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88adae626ae54967f671bafe38b9b75477812f68489f7eaef211f4b3e9eb8dd6
description: Configure Okta as a SAML identity provider for Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med Okta

Om du använder Okta som SAML-identitetsprovider (IdP) så kan du använda informationen i det här ämnet för att konfigurera SAML-autentisering för Tableau Cloud eller Tableau Cloud Manager (TCM). Du kan också använda avsnittet [How to Configure SAML 2.0 for Tableau Cloud](https://saml-doc.okta.com/SAML_Docs/How-to-Configure-SAML-2.0-for-Tableau-Online.html) i Okta-dokumentationen.

Tableau Clouds SAML-integration med Okta stöder tjänsteleverantörsinitierad enkel inloggning, identitetsproviderinitierad enkel inloggning och enkel utloggning.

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

Gör följande i Oktas administratörskonsol: 

**Obs!** För TCM använder du ”Tableau Cloud-programmet” i identitetsprovidern för att konfigurera TCM-autentisering.

1. Öppna en ny flik eller ett nytt fönster i webbläsaren och logga in på Okta-administratörskonsolen.
2. Från fönstret till vänster väljer du Program > Program och klickar på knappen Bläddra i programkatalogen.
3. Sök efter och klicka på ”Tableau Cloud” och klicka sedan på knappen Lägg till integration. Fliken Allmänna inställningar öppnas.
4. (Valfritt) Om du har mer än en Tableau Cloud\-plats inkluderar du platsnamnet i fältet Programetikett för att göra det lättare för dig att skilja mellan dina Tableau Cloud-programinstanser.
5. Gå till fliken Sign On (Logga in), klicka på Edit (Redigera) och gör följande:
    
    1. Under Metadata-detaljer kopierar du Metadata-URL:en.
    2. Klistra in webbadressen i en ny webbläsare och spara resultaten som en fil med standardinställningen ”metadata.xml”.

## Steg 2: Konfigurera SAML i Tableau Cloud eller TCM

Slutför följande procedur när du har sparat SAML-metadatafilen från Okta enligt beskrivningen i avsnittet ovan.

**För Tableau Cloud**

1. Återgå till sidan Ny konfiguration i Tableau Cloud, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil som du sparade från Okta. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Mappa attributnamnen (kontroller) under 3\. Mappa attribut till motsvarande attributnamn (kontroller) på sidan Tableau Cloud User Profile Mappings (Mappningar av Tableau Cloud-användarprofiler).
3. Under 4\. Välj standard för inbäddning av vyer (valfritt) väljer du den funktion som du vill aktivera när användare får tillgång till inbäddat innehåll. Mer information finns i avsnittet [Om att aktivera iFrame-inbäddning](#enable-iframe-embedding) nedan.
4. Klicka på knappen Save and Continue.

**För TCM**

1. Tillbaka i TCM, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil som du sparade från Okta. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Mappa attributnamnen (kontroller) under 3\. Mappa attribut till motsvarande attributnamn (kontroller) på sidan Tableau Cloud User Profile Mappings (Mappningar av Tableau Cloud-användarprofiler).
3. Klicka på knappen Save and Continue.

## Steg 3. Konfigurera ”Tableau Cloud\-programmet” hos identitetsprovidern

För Tableau Cloud kommer proceduren i det här avsnittet att använda informationen från 5\. Hämta Tableau Cloud-metadata under Metod 2: Kopiera metadata och ladda ner certifikat på sidan Ny konfiguration i Tableau Cloud. För TCM kommer proceduren i det här avsnittet att använda informationen från 4\. Hämta Tableau Cloud Metadata, under Metod 2: Kopiera metadata och ladda ner certifikat på sidan Autentisering i TCM.

**Obs!** För TCM använder du ”Tableau Cloud-programmet” i identitetsprovidern för att konfigurera TCM-autentisering.

1. I Okta-administratörskonsolen klickar du på fliken Tilldelningar för att lägga till dina användare eller grupper.
2. Klicka på Klar när du är klar.
3. Klicka på fliken Inloggning och klicka på Redigera i avsnittet Inställningar.
4. (Valfritt) Om du vill aktivera enkel utloggning gör du följande:
    
    1. Markera kryssrutan Aktivera API-integrering.
    2. Kopiera värdet "URL för enkel utloggning" från Tableau Cloud-metadatafilen. Till exempel <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://xxxx/public/sp/SLO/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"/>. Mer information finns i [Konfigurera enkel utloggning med SAML med Okta](https://kb.tableau.com/sv-se/articles/howto/configure-single-logout-using-saml-with-okta?lang=sv-se) i Tableaus kunskapsbas.
    3. I textrutan Avancerade inloggningsinställningar anger du det värde du kopierade i steg b.
    4. Klicka på knappen Browse (Bläddra) bredvid Signature Certificate (Signaturcertifikat) och gå till den certifikatfil du laddade ner i avsnittet ovan.
    5. Markera filen och klicka på knappen Ladda upp.
    6. Klicka på Spara när du är klar.
5. Välj Applications (Program) > Applications (Program), klicka på Tableau Cloud-programmet, välj fliken Sign On (Logga in) och gör följande:
    
    1. Klicka på Redigera.
    2. Klistra in värdet för Entitets-ID för Tableau Cloud från Tableau Cloud eller TCM i textrutan Tableau Cloud entity ID (Entitets-ID för Tableau Cloud) i delen Advanced Sign-on Settings (Avancerade inloggningsinställningar) i Oktas administratörskonsol.
        
        ![](/tableau/current/sv-se/online/sv-se/Img/saml_okta_entityID.png)
    3. Klistra in värdet för ACS-webbadress för Tableau Cloud från Tableau Cloud eller TCM i textrutan Tableau Cloud ACS URL (ACS-webbadress för Tableau Cloud) i Oktas administratörskonsol.
        
        ![](/tableau/current/sv-se/online/sv-se/Img/saml_okta_ACS.png)
    
    **Obs!** SAML-konfigurationsinställningarna för Tableau Cloud och TCM visas i en annan ordning än de på sidan för Okta-inställningarna. Se till att ange entitets-ID för Tableau Cloud och ACS-webbadressen anges i rätt Okta-fält för att undvika problem med SAML-autentiseringen.
6. Klicka på Spara när du är klar.

## Steg 4: Testa SAML-konfigurationen

Gör följande i Okta:

- Lägg till en exempelanvändare i Okta och tilldela den till ”Tableau Cloud-programmet”.

Gör följande i Tableau Cloud eller TCM:

1. Lägg till den Okta-användaren i Tableau Cloud för att testa SAML-konfigurationen.
    
    - Information om hur du lägger till användare i Tableau Cloud finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Mer information om att lägga till användare i TCM finns i ämnet [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).
2. Gör något av följande:
    
    - I Tableau Cloud, under 7\. Testa konfiguration på sidan Ny konfiguration, klickar du på knappen Testa konfiguration.
    - I TCM, under 6\. Testa konfiguration, klickar du på knappen Testa konfiguration.

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

**Obs!** Om anslutningen misslyckas, överväg att behålla attributet `NameID` i Tableau som det är.

## Steg 5: Lägg till ytterligare användare till den SAML-aktiverade Tableau Cloud\-platsen eller TCM

Om du planerar att använda SCIM för att provisionera användarna från Okta lägger du inte till dem manuellt i Tableau Cloud. Mer information finns i [Konfigurera SCIM med Okta](https://help.tableau.com/current/online/sv-se/scim_config_okta.htm). Om du inte använder SCIM använder du stegen nedan för att lägga till ytterligare användare på platsen. **Obs!** SCIM-provisionering är inte tillgängligt för TCM.

Proceduren som beskrivs i det här avsnittet utförs på sidan Användare i Tableau Cloud.

1. När du har slutfört stegen ovan går du till sidan Användare från den vänstra rutan.
2. Följ proceduren som beskrivs i följande ämnen:
    
    - [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm) för Tableau Cloud
    - [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm) för TCM.

## Om att aktivera iFrame-inbäddning

**Obs!** Gäller enbart Tableau Cloud.

När du aktiverar SAML på platsen måste du ange hur användare ska logga in för att komma åt vyer som är inbäddade på webbsidor. Använd de här stegen för att konfigurera Okta så att det går att autentisera inbyggda ramar (iFrame) för inbäddade visualiseringar. Inbäddning av infogade ramar kan ge en mer sömlös användarupplevelse när man loggar in för att visa inbäddade visualiseringar. Om en användare exempelvis redan är autentiserad hos din identitetsprovider och iFrame-inbäddning är aktiverad, kan användaren sömlöst autentisera med Tableau Cloud när denne bläddrar till sidor som innehåller en inbäddad visualisering.

**Varning:** IFrame kan vara sårbart för klickkapning. _Klickkapning_ är en typ av attacker mot webbsidor där angriparna försöker lura användarna att klicka på eller skriva in innehåll genom att visa en sida i ett genomskinligt lager ovanpå en orelaterad sida. När det gäller Tableau Cloud kan en angripare försöka använda klickkapning för att samla in användarnas inloggningsuppgifter eller få en autentiserad användare att ändra inställningarna. Mer information om klickkapning finns på sidan om [klickkapning](https://www.owasp.org/index.php/Clickjacking) på OWASP:s webbplats (Open Web Application Security Project).

1. Logga in på din Okta-administratörskonsol.
2. Från fönstret till vänster väljer du Anpassningar > Övrigt och navigerar till avsnittet IFrame-inbäddning.
3. Klicka på Redigera, markera kryssrutan Tillåt iFrame-inbäddning och klicka sedan på Spara.