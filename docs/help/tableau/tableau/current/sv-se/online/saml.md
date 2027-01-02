---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd5117103a018dac9e544602fcef90576b0a9ec7a59372f4c4f9678ee507bae8
title: SAML
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8058b4ac3b8f1794a4a118f050c42b0bf1f9a9a58b4aea78de5f2db9216d5e0f
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Hoppa till huvudinnehåll](#main-content)

# SAML

SAML (Security Assertion Markup Language) är en XML-standard som gör det möjligt för säkra webbdomäner att utbyta användarautentiserings- och auktoriseringsdata. Du kan konfigurera Tableau Cloud eller Tableau Cloud Manager (TCM) att autentisera användare med SAML 2.0 med hjälp av en extern identitetsprovider (IdP). Inga användarinloggningsuppgifter lagras med Tableau och om du använder SAML kan du lägga till Tableau i organisationens miljö för enkel inloggning.

Användarautentisering via SAML gäller inte behörigheter och auktorisering för Tableau Cloud\-innehåll, t.ex. datakällor och arbetsböcker. Den styr inte heller åtkomsten till underliggande data som arbetsböcker och datakällor ansluter till.

**Obs!** Tableau Cloud har stöd för SAML som har initierats av både tjänsteleverantören och IdP i webbläsare och Tableau Mobile-appen. SAML-anslutningar från Tableau Desktop måste initieras av en tjänsteleverantör.

## Autentiseringsöversikt

Följande bild visar stegen för att autentisera en användare med enkel inloggning i ett typiskt tjänstproviderinitierat flöde:

![](/tableau/current/sv-se/online/sv-se/Img/saml_about_cloud.png)

1. Användaren går till inloggningssidan för Tableau Cloud eller TCM eller klickar på URL:en för en publicerad arbetsbok.
2. Tableau initierar autentiseringsprocessen genom att omdirigera klienten till den konfigurerade IdP:n.
3. IdP:n ber om användarens användarnamn och lösenord. När användaren har skickat giltiga inloggningsuppgifter autentiseras användaren av IdP.
4. IdP:n skickar tillbaka ett SAML-svar till klienten som anger att autentiseringen lyckades. Klienten skickar vidare SAML-svaret till Tableau Cloud eller TCM.
5. Tableau Cloud eller TCM kontrollerar att användarnamnet i SAML-svaret matchar en licensierad användare som lagras i Tableau Cloud-lagringsplatsen. Om en matchning verifieras så svarar Tableau Cloud eller TCM klienten med det begärda innehållet eller Informationen.

## Andra artiklar i det här avsnittet