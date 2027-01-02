---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca63684b0a1fe62ff80e622eacec192c4e5fbfe0809f22e902cc585f2d1aa23c
title: Konfigurera SAML med Microsoft Entra ID
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bc2dcb73d9309d5e3b0f23e4e9d194e2208675eb0151220e8cb57f673cd3a2a
description: Configure Microsoft Entra ID as a SAML identity provider for Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med Microsoft Entra ID

Om du har konfigurerat Microsoft Entra ID (även kallat Microsoft Azure Active Directory \[Azure AD\]) som SAML-identitetsprovider (IdP) ska du använda informationen i det här ämnet tillsammans med Microsoft Entra-dokumentationen för att lägga till Tableau Cloud eller Tableau Cloud Manager (TCM) bland dina program med enkel inloggning.

**Obs!** 

- De här stegen gäller ett program från en utomstående tillverkare och kan ändras utan vår vetskap. Om de steg som beskrivs här inte motsvarar vad du ser med ditt IdP-konto kan du använda de allmänna [konfigurationsstegen för SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#SAML) och i kombination med IdP-dokumentationen.
- Från och med februari 2022 krävs flerfaktorsautentisering (MFA) via er SAML-identitetsprovider (IdP) för enkel inloggning för Tableau.
- Konfigurationsstegen i identitetsprovidern kan vara i en annan ordning än vad du ser i Tableau.

## Förutsättningar

Innan du kan konfigurera Tableau och SAML med Entra ID måste följande krav vara uppfyllda:

- [Förutsättningarna](https://learn.microsoft.com/sv-se/entra/identity/saas-apps/tableauonline-tutorial#prerequisites) som beskrivs i Självstudie: Microsoft Entra SSO-integrering med Tableau Cloud måste uppfyllas.

- Du måste [skapa en Microsoft Entra-testanvändare](https://learn.microsoft.com/sv-se/entra/identity/saas-apps/tableauonline-tutorial#create-a-microsoft-entra-test-user) enligt beskrivningen i Självstudie: Microsoft Entra SSO-integrering med Tableau Cloud.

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

Gör följande i Entra:

**Obs!** För TCM använder du ”Tableau Cloud-programmet” i identitetsprovidern för att konfigurera TCM-autentisering.

1. Logga in på [administrationscentret för Microsoft Entra](https://entra.microsoft.com/) som minst Cloud Application Administrator (molnprogramadministratör).
2. Navigera till Enterprise applications (Företagsprogram) > New application (Nytt program).
3. På sidan Browse Microsoft Entra Gallery (Bläddra i Microsoft Entra-galleriet) skriver du ”Tableau Cloud” i sökrutan.
4. Klicka på Tableau Cloud i sökresultatet och ändra standardnamnet på programinstansen i den högra panelen om du vill. Klicka sedan på Create (Skapa).  
    **Obs!** 
    
    - Det kan ta en stund att lägga till instansen av Tableau Cloud-programmet.
    - När du skapar en instans av Tableau Cloud-programmet via galleriet är SAML den enda konfigurationstypen som stöds för integrering med Tableau.
5. I den vänstra rutan navigerar du till Single sign-on (Enkel inloggning).
6. På sidan där du väljer metod för enkel inloggning väljer du SAML.
7. På sidan Set up Single Sign-On with SAML (Konfigurera enkel inloggning med SAML), bredvid Basic SAML Configuration (Grundläggande SAML-konfiguration), klickar du på Edit (Redigera) och gör följande:
    
    1. I textrutan Identifier (Entity ID) (Identifierare (entitets-ID)) anger du följande platshållar-URL som du kommer att redigera igen i steg 3: `https://sso.online.tableau.com/public/sp/metadata?alias=<entityid>`
    2. I textrutan Reply URL (Svars-URL) anger du följande platshållar-URL som du kommer att redigera igen i steg 3: `https://sso.online.tableau.com/public/sp/`
    3. Välj Spara.
8. Sedan klickar du på Edit (Redigera) bredvid SAML Signing Certificate (SAML-signeringscertifikat).
9. Klicka på Download (Ladda ner) för att ladda ner Federation Metadata XML (XLM-metadatadokumentet för sammanslutna partners).
10. Slutligen väljer du Edit (Redigera) bredvid Attributes & Claims (Attribut och anspråk) för att förbereda för steg 2.2 nedan.

## Steg 2: Konfigurera SAML i Tableau Cloud eller TCM

Slutför följande procedur när du har sparat SAML-metadatafilen från Entra enligt beskrivningen i avsnittet ovan.

**För Tableau Cloud**

1. Återgå till sidan Ny konfiguration i Tableau Cloud, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil som du sparade från Entra. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Under 3\. Mappa attribut kopierar du motsvarande attributnamn (kontroller) från avsnittet Attributes & Claims (Attribut och anspråk) i Entra:
    
    1. Ange det kontrollvärde som används av organisationen i fältet Användarnamn. Organisationen kan till exempel använda `nameID`, `mail`, `userprincipalName`, URL:en `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` eller något annat kontrollvärde.
    2. För de återstående valfria fälten kopierar du URL-namnanspråken.
3. Under 4\. Välj standard för inbäddning av vyer (valfritt) väljer du den funktion som du vill aktivera när användare får tillgång till inbäddat Tableau-innehåll.
4. Välj knappen Spara och fortsätt.
5. Gå till 5\. Hämta Tableau Cloud-metadata för att förbereda för steg 3.1 nedan.

**För TCM**

1. Tillbaka i TCM, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil som du sparade från Entra. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Under 3\. Mappa attribut kopierar du motsvarande attributnamn (kontroller) från avsnittet Attributes & Claims (Attribut och anspråk) i Entra:
    
    1. Ange det kontrollvärde som används av organisationen i fältet Användarnamn. Organisationen kan till exempel använda `nameID`, `mail`, `userprincipalName`, URL:en `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` eller något annat kontrollvärde.
    2. För de återstående valfria fälten kopierar du URL-namnanspråken.
3. Välj knappen Spara och fortsätt.
4. Gå till 4\. Hämta Tableau Cloud-metadata för att förbereda för steg 3.1 nedan.

## Steg 3: Konfigurera ”Tableau Cloud\-programmet” i din identitetsprovider

1. I Entra, bredvid Basic SAML Configuration (Grundläggande SAML-konfiguration) på sidan Set up Single Sign-On with SAML (Konfigurera enkel inloggning med SAML), klickar du på Edit (Redigera) och gör följande:
    
    1. Gör något av följande för Identifier (Entity ID) (Identifierare \[entitets-ID\]):
        
        - I Tableau Cloud, under 5\. Hämta Tableau Cloud-metadata, kopierar du URL:en för Entitets-ID för Tableau Cloud.
        - I TCM, under 4\. Hämta Tableau Cloud-metadata, kopierar du URL:en för Entitets-ID för Tableau Cloud.
    2. Gör något av följande för Reply URL (Svars-URL):
        
        - I Tableau Cloud, under 5\. Hämta Tableau Cloud-metadata, kopierar du ACS-webbadress för Tableau Cloud.
        - I TCM, under 4\. Hämta Tableau Cloud-metadata, kopierar du ACS-webbadress för Tableau Cloud.
    3. Välj Spara.

## Steg 4: Testa SAML-konfigurationen

Gör följande i Entra:

- Tilldela [en Microsoft Entra-testanvändare](https://learn.microsoft.com/sv-se/entra/identity/saas-apps/tableauonline-tutorial#assign-the-microsoft-entra-test-user) enligt beskrivningen i Självstudie: Microsoft Entra SSO-integrering med Tableau Cloud.

Gör följande i Tableau Cloud eller TCM:

1. Lägg till Entra-användaren i Tableau Cloud eller TCM för att testa SAML-konfigurationen.
    
    - Information om hur du lägger till användare i Tableau Cloud finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Mer information om att lägga till användare i TCM finns i ämnet [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).
2. Gör _något_ av följande:
    
    - I Tableau Cloud, under 7\. Testa konfiguration på sidan Ny konfiguration, klickar du på knappen Testa konfiguration.
    - I TCM, under 6\. Testa konfiguration, klickar du på knappen Testa konfiguration.

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

## Ytterligare anmärkningar om SAML-stödet med Microsoft Entra ID

- Undvik att SP-initierad enkel utloggning (SLO) aktiveras genom att se till att IdP-metadata som laddas upp till SAML-inställningarna för Tableau Cloud eller TCM inte innehåller SLO-slutpunkten. Du kan också ersätta det befintliga ”SingleLogoutService”-värdet med ”https://sso.online.tableau.com/public/idp/SSO” i IdP-metadata som du laddar upp till SAML-inställningarna för Tableau Cloud eller TCM.
- Om du använder IdP-initierad enkel inloggning för programmet anger du inget värde för inloggnings-URL i Tableau Cloud- eller TCM-programmet från galleriet i Entra. Om du anger ett värde för det här fältet kringgår du IdP-initierad enkel inloggning.
- Om du konfigurerar en [Använda en anpassad domän med Tableau Cloud](https://help.tableau.com/current/online/sv-se/custom_domain.htm) för din Tableau Cloud-plats måste du uppdatera både entitets-ID:t för Tableau Cloud och ACS-URL:en i IdP:ns programinställningar så att de motsvarar den anpassade domänen. Om din anpassade domän till exempel är `analytics.example.com` ska du uppdatera dessa webbadresser så att de innehåller den domänen i stället för standardwebbadresserna för Tableau Cloud.
    
    Uppdatera till exempel Entra ID:s **Identifier**(Entity ID) (Identifierare \[entitets-ID\]) och **Reply URL** (ACS-URL) (Svars-URL\[ACS-URL\]).