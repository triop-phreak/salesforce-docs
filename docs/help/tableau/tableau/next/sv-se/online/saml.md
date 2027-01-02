---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c770e415b6939fc702d79cae44e7ee060a7c311a97aa4e4ee7f77bdfb9783ed9
title: SAML
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/saml.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92715f0f79399a62a868fe6827898af69e2f7d44bcd9571b85285276c1d0280e
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Hoppa till huvudinnehåll](#main-content)

# SAML

SAML (Security Assertion Markup Language) är en XML-standard som gör det möjligt för säkra webbdomäner att utbyta användarautentiserings- och auktoriseringsdata. Du kan konfigurera Tableau Cloud eller Tableau Cloud Manager (TCM) att autentisera användare med SAML 2.0 med hjälp av en extern identitetsprovider (IdP). Inga användarinloggningsuppgifter lagras med Tableau och om du använder SAML kan du lägga till Tableau i organisationens miljö för enkel inloggning.

Användarautentisering via SAML gäller inte behörigheter och auktorisering för Tableau Cloud\-innehåll, t.ex. datakällor och arbetsböcker. Den styr inte heller åtkomsten till underliggande data som arbetsböcker och datakällor ansluter till.

**Obs!** Tableau Cloud har stöd för SAML som har initierats av både tjänsteleverantören och IdP i webbläsare och Tableau Mobile-appen. SAML-anslutningar från Tableau Desktop måste initieras av en tjänsteleverantör.

## Autentiseringsöversikt

Följande bild visar stegen för att autentisera en användare med enkel inloggning i ett typiskt tjänstproviderinitierat flöde:

![](/tableau/next/sv-se/online/sv-se/Img/saml_about_cloud.png)

1. Användaren går till inloggningssidan för Tableau Cloud eller TCM eller klickar på URL:en för en publicerad arbetsbok.
2. Tableau initierar autentiseringsprocessen genom att omdirigera klienten till den konfigurerade IdP:n.
3. IdP:n ber om användarens användarnamn och lösenord. När användaren har skickat giltiga inloggningsuppgifter autentiseras användaren av IdP.
4. IdP:n skickar tillbaka ett SAML-svar till klienten som anger att autentiseringen lyckades. Klienten skickar vidare SAML-svaret till Tableau Cloud eller TCM.
5. Tableau Cloud eller TCM kontrollerar att användarnamnet i SAML-svaret matchar en licensierad användare som lagras i Tableau Cloud-lagringsplatsen. Om en matchning verifieras så svarar Tableau Cloud eller TCM klienten med det begärda innehållet eller Informationen.

## Andra artiklar i det här avsnittet