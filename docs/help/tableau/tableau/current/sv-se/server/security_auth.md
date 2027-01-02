---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9140c446ee1a212afff552ecacf34ca05b87e2b7ff59605650d189b35d88d58a
title: Autentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/sv-se/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d34074d404e57d542abcb55d44bbe486583d5e00c41fc8f1660cfb389eb72300
description: Understand authentication options for signing in to Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Autentisering

Autentisering verifierar en användares identitet. Alla som behöver tillgång till Tableau Server – oavsett om det är för att hantera servern eller för att publicera, bläddra i eller administrera innehåll – måste finnas som en användare i Tableau Server-lagringsplatsen. Autentiseringen kan utföras av Tableau Server (lokal autentisering) eller av en extern process. I det senare fallet måste du konfigurera Tableau Server för extern autentisering med en teknik som Kerberos, SSPI, SAML eller OpenID. Oavsett om autentiseringen sker lokalt eller externt så måste varje användaridentitet finnas i Tableau Server-lagringsplatsen. Lagringsplatsen hanterar auktoriseringsmetadata för användaridentiteter.

Letar du efter Tableau Server i Linux? Läs mer i [Autentisering](https://help.tableau.com/current/server-linux/sv-se/security_auth.htm "Öppnar avsnittet på en ny webbläsarflik").

Även om alla användaridentiteter i slutänden finns med och lagras i Tableau Server-lagringsplatsen måste du hantera användarkonton för Tableau Server i ett identitetsregister. Det finns två ömsesidigt uteslutande alternativ för identitetsregister: LDAP och lokalt. Tableau Server har stöd för godtyckliga LDAP-kataloger, men har optimerats för LDAP via Active Directory. Om du inte använder en LDAP-katalog kan du använda det lokala identitetsregistret i Tableau Server. Mer information finns i [Identitetsregister](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm).

Som följande tabell visar avgör det identitetsregister du använder till viss del vilka autentiseringsalternativ som är tillgängliga.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Identitets-&nbsp;</p><p rowspan="2">Arkiv</p></th><th colspan="9">Autentiseringsmekanism</th></tr><tr><td>Grundläggande</td><td>SAML</td><td>Plats-SAML</td><td>Kerberos</td><td>(Endast Windows)<p>Automatisk</p><p>Inloggning</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Anslutna program</td><td>Betrodd<p>autentisering</p></td><td>Ömsesidig<p>SSL</p></td></tr><tr><td>Lokalt</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Active<p>Directory</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>LDAP</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr></tbody></table>

Åtkomst- och administrationsbehörigheter implementeras via platsroller. Platsrollerna definierar vilka användare som är administratörer och vilka användare som är innehållskonsumenter och publicerar på serven. Mer information om administratörer, platsroller, grupper, gästanvändare och användarrelaterade administrationsuppgifter finns i [Användare](https://help.tableau.com/current/server/sv-se/users.htm) och [Platsroller för användare](https://help.tableau.com/current/server/sv-se/users_site_roles.htm).

**Obs!** När det gäller autentisering är det viktigt att förstå att användarna inte är auktoriserade att komma åt externa datakällor via Tableau Server bara för att de har ett konto på servern. Med andra ord fungerar Tableau Server i standardkonfigurationen inte som proxyserver för externa datakällor. Den här typen av åtkomst kräver ytterligare konfiguration av datakällan i Tableau Server eller autentisering vid datakällan när användaren ansluter från Tableau Desktop.

## Kompatibilitet för extra autentisering

Vissa autentiseringsmetoder kan användas tillsammans. I följande tabell ser du vilka autentiseringsmetoder som kan kombineras. Celler med ett kryss anger att metoderna är kompatibla. Tomma celler betyder att metoderna inte är kompatibla.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"></colgroup><tbody><tr><th>&nbsp;</th><td>Anslutna program</td><td>Betrodd autentisering</td><td>Serveromfattande SAML</td><td>Plats-SAML</td><td>Kerberos</td><td>(Endast Windows)<p>Automatisk inloggning (Microsoft</p><p>SSPI)</p></td><td>Ömsesidig SSL</td><td>OpenID Connect</td></tr><tr><td>Tableau-anslutna appar</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Betrodd autentisering</td><td>&nbsp;</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Serveromfattande SAML</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Plats-SAML</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Kerberos</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Automatisk inloggning (Microsoft SSPI)</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Ömsesidig SSL</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Ej tillämpligt</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>OpenID Connect</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Ej tillämpligt</td></tr><tr><td>Personlig åtkomsttoken</td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td></tr></tbody></table>

**\*** Personliga åtkomsttoken fungerar inte direkt med autentiseringsmekanismen som anges i dessa kolumner för att autentisera till REST API. Istället använder personliga åtkomsttoken Tableau Server-användarkontouppgifter för att autentisera till REST API.

## Kompatibilitet med klientautentisering

### Autentisering hanteras via ett användargränssnitt (UI)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Klienter</p></th><th colspan="9">Autentiseringsmekanism</th><td>&nbsp;</td></tr><tr><td>Grundläggande</td><td>SAML</td><td>Plats-SAML</td><td>Kerberos</td><td>(Endast Windows)<p>Automatisk</p><p>Inloggning</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Anslutna program</td><td>Betrodd<p>autentisering</p></td><td>Ömsesidig<p>SSL</p></td><td>Personlig åtkomsttoken</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td><p>Tableau Prep Builder</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Tableau Mobile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p>(endast iOS <b>*</b>)</p></td><td style="text-align: center;">X<p><b>**</b></p></td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Webbläsare</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p><b>***</b></p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr></tbody></table>

**\*** Enkel inloggning med Kerberos stöds inte för Android, men det går att återgå till användarnamn och lösenord. Mer information finns i [Anmärkning 5: Android-plattform](https://help.tableau.com/current/server/sv-se/kerberos_browser.htm#note5).

\***\*** SSPI är inte kompatibelt med Workspace ONE-versionen av Tableau Mobile-appen.

\***\*\*** Endast i inbäddningsarbetsflöden.

### Autentisering hanteras programmatiskt

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Klienter</p></th><th colspan="9">Autentiseringsmekanism</th><td>&nbsp;</td></tr><tr><td>Grundläggande</td><td>SAML</td><td>Plats-SAML</td><td>Kerberos</td><td>(Endast Windows)<p>Automatisk</p><p>Inloggning</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connect</p></td><td>Anslutna program</td><td>Betrodd<p>autentisering</p></td><td>Ömsesidig<p>SSL</p></td><td>Personlig åtkomsttoken</td></tr><tr><td>REST API</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd 2.0</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr></tbody></table>

## Lokal autentisering

Om servern är konfigurerad för att använda lokal autentisering autentiseras användarna av Tableau Server. När användare loggar in och anger sina inloggningsuppgifter via Tableau Desktop, tabcmd, API eller en webbklient, så verifierar Tableau Server inloggningsuppgifterna.

Om du vill aktivera det här scenariot måste du först skapa en identitet för varje användare. Du skapar en identitet genom att ange ett användarnamn och ett lösenord. För att komma åt eller interagera med innehåll på servern måste användarna också tilldelas en platsroll. Du kan lägga till användaridentiteter i Tableau Server i serverns gränssnitt med [tabcmd-kommandon](https://help.tableau.com/current/server/sv-se/tabcmd_cmd.htm) eller med [REST API](https://help.tableau.com/current/api/rest_api/sv-se/help.htm#REST/rest_api.htm).

Du kan också skapa grupper i Tableau Server för att hantera och tilldela roller till större uppsättningar med relaterade användargrupper (till exempel ”Marknadsföring”).

När du konfigurerar Tableau Server för lokal autentisering kan du ange lösenordspolicyer och kontoutelåsning när fel lösenord anges. Läs mer i [Lokal autentisering](https://help.tableau.com/current/server/sv-se/local_auth.htm).

**Obs!** Tableau-inloggning med flerfaktorsautentisering finns bara för Tableau Cloud.

## Externa autentiseringslösningar

Du kan konfigurera Tableau Server med ett flertal externa autentiseringslösningar.

### NTLM och SSPI

Om du konfigurerar Tableau Server att använda Active Directory under installationen används NTLM som standard för användarautentisering.

När en användare loggar in på Tableau Server från Tableau Desktop eller en webbklient skickas inloggningsuppgifterna till Active Directory, som kontrollerar dem och skickar tillbaka en åtkomsttoken till Tableau Server. Tableau Server hanterar sedan användaråtkomsten till Tableau-resurserna baserat på de platsroller som finns i lagringsplatsen.

Om Tableau Server är installerat på en Windows-dator med Active Directory kan du även aktivera automatisk inloggning. I så fall använder Tableau Server Microsoft SSPI för att logga in användarna automatiskt baserat på deras Windows-användarnamn och -lösenord. Detta skapar en upplevelse som påminner om enkel inloggning (SSO).

Aktivera inte SSPI om du tänker konfigurera Tableau Server för SAML, betrodd autentisering, en belastningsutjämnare eller en proxyserver. SSPI stöds inte i de här fallen. Läs mer i [tsm authentication sspi <kommandon>](https://help.tableau.com/current/server/sv-se/cli_authentication_tsm.htm#TSMSspi).

### Kerberos

Du kan konfigurera Tableau Server att använda Kerberos för Active Directory. Läs mer i avsnittet om [Kerberos](https://help.tableau.com/current/server/sv-se/kerberos.htm).

### SAML

Du kan konfigurera Tableau Server att använda SAML-autentisering (Security Assertion Markup Language). Med SAML autentiserar en extern identitetsprovider användarens inloggningsuppgifter och skickar sedan en säkerhetsförsäkran till Tableau Server med information om användarens identitet.

Mer information finns i [SAML](https://help.tableau.com/current/server/sv-se/saml.htm).

### OpenID Connect

OpenID Connect (OIDC) är ett standardautentiseringsprotokoll med vilket användare kan logga in hos en identitetsprovider som Google. När de har loggat in hos sin identitetsprovider loggas de automatiskt in på Tableau Server. Om OIDC ska användas med Tableau Server måste servern konfigureras att använda det lokala identitetsregistret. Active Directory- eller LDAP-identitetsregister stöds inte med OIDC. Mer information finns i [OpenID Connect](https://help.tableau.com/current/server/sv-se/openid_auth.htm).

### Ömsesidig SSL

Om du använder ömsesidig SSL kan du tillhandahålla användare av Tableau Desktop, Tableau Mobile och andra godkända Tableau-klienter säker direkt åtkomst till Tableau Server. När du använder ömsesidig SSL och en klient med ett giltigt SSL-certifikat ansluter till Tableau Server bekräftar Tableau Server klientcertifikatet och autentiserar användaren baserat på användarnamnet i klientcertifikatet. Om klienten saknar ett giltigt SSL-certifikat kan Tableau Server neka anslutningen. Mer information finns i [Konfigurera ömsesidig SSL-autentisering](https://help.tableau.com/current/server/sv-se/ssl_config_mutual.htm).

### Anslutna appar

#### Direkt förtroende

Tableau-anslutna appar har friktionsfri och säker autentisering tack vare ett explicit förtroende mellan Tableau Server-platsen och de externa program där Tableau-innehåll har bäddats in. De anslutna apparna gör det också möjligt att programmatiskt auktorisera åtkomst till Tableaus REST API med JSON-webbtoken (JWT). Mer information finns i [Använda Tableau-anslutna program för programintegrering](https://help.tableau.com/current/server/sv-se/connected_apps.htm).

#### EAS eller OAuth 2.0-förtroende

Du kan registrera en extern auktoriseringsserver (EAS) med Tableau Server för att skapa en förtroenderelation mellan Tableau Server och EAS med standardprotokollet OAuth 2.0. Tack vare förtroenderelationen kan användarna använda enkel inloggning, via er identitetsprovider, till inbäddat Tableau-innehåll. Genom att registrera en EAS kan ni dessutom auktorisera åtkomst till Tableaus REST API med JSON-webbtoken (JWT) programmatiskt. Mer information finns i [Konfigurera anslutna program med OAuth 2.0-förtroende](https://help.tableau.com/current/server/sv-se/connected_apps_eas.htm).

### Betrodd autentisering

Med betrodda biljetter (som också kallas ”betrodda biljetter”) kan du konfigurera ett förtroende mellan Tableau Server och en eller flera webbservrar. När Tableau Server tar emot en begäran från en betrodd webbserver antar Tableau Server att webbservern redan har tagit hand om all nödvändig autentisering. Tableau Server tar emot begäran med en inlösningsbar token eller biljett och presenterar en individanpassad vy för användaren, med hänsyn till användarens roll och behörigheter. Mer information finns i [Betrodd autentisering](https://help.tableau.com/current/server/sv-se/trusted_auth.htm).

### LDAP

Du kan också konfigurera Tableau Server att använda LDAP för användarautentisering. Användarna autentiseras genom att deras inloggningsuppgifter skickas till Tableau Server, som sedan försöker binda till LDAP-instansen med hjälp av uppgifterna. Om bindningen lyckas är inloggningsuppgifterna giltiga och Tableau Server tilldelar användaren en session.

Bindning är det handskaknings-/autentiseringssteg som sker när en klient försöker komma åt en LDAP-server. Tableau Server utför detta för sig själv när det skickar olika icke-autentiseringsrelaterade frågor (som import av användare och grupper).

Du kan konfigurera vilken typ av bindning du vill att Tableau Server ska använda för att kontrollera användarnas inloggningsuppgifter. Tableau Server har stöd för GSSAPI och enkel bindning. Med enkel bindning skickas uppgifterna direkt till LDAP-instansen. Du bör konfigurera SSL för att kryptera bindningskommunikationen. Autentiseringen kan i det här fallet tillhandahållas av den inbyggda LDAP-lösningen eller med en extern process, som SAML.

Mer information om att planera för och konfigurera LDAP finns i [Identitetsregister](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm#plan) och [Konfigurationsreferens för externt identitetsregister](https://help.tableau.com/current/server/sv-se/ldap_config.htm).

### SCIM

I Tableau Server används SCIM, ett system för identitetshantering över flera domäner, som standard för automatisering av provisionering och hantering av användare och grupper från externa molnbaserade identitetsproviders. Även om SCIM inte är en autentiseringsmetod i sig, så provisionerar systemet användare som sedan autentiseras med de metoder som konfigurerats för din Tableau Server. Mer information finns i [SCIM](https://help.tableau.com/current/server/sv-se/scim_config_online.htm).

## Andra autentiseringsscenarier

- REST API: [Logga in och ut (autentisering)](https://help.tableau.com/current/api/rest_api/sv-se/help.htm#REST/rest_api_concepts_auth.htm)
    
    **Obs!** REST API har inte stöd för enkel SAML-inloggning.
- Autentisering på mobila enheter: [Enkel inloggning för Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_sso.htm)
- Certifikatförtroende för TSM-klienter: [Ansluta TSM-klienter](https://help.tableau.com/current/server/sv-se/tsm_overview.htm#Connecti)

## Dataåtkomst och källautentisering

Du kan konfigurera Tableau Server med stöd för ett flertal olika autentiseringsprotokoll för olika datakällor. Autentiseringen av dataanslutningar kan ske oberoende av Tableau Server-autentiseringen.

Du kan till exempel konfigurera användarautentisering för Tableau Server med lokal autentisering samtidigt som du konfigurerar OAuth- eller SAML-autentisering för specifika datakällor. Läs mer i [Autentisering av dataanslutningar](https://help.tableau.com/current/server/sv-se/security_data_connection_auth.htm).

## Andra artiklar i det här avsnittet