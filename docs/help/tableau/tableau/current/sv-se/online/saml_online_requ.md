---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d46303a506a65cb749b96d35b89c90e2675339d2a92e389e292684518222254
title: SAML-krav för Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89cc8085ef77cd30a02910ee9e261c2bb8b721ed0b5e34c5951ac37ddf0a3f7b
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# SAML-krav för Tableau Cloud

Skaffa det du behöver för att uppfylla kraven innan du konfigurerar SAML för Tableau Cloud eller Tableau Cloud Manager (TCM).

- [Krav på identitetsleverantör (IdP) för konfiguration av Tableau](#idp-reqs)
- [Anteckningar och krav för SAML-kompatibilitet](#compatibility-notes)
- [Använda enkel inloggning för SAML i Tableau-klientprogram](#saml-sso-tableau-client)
- [Resultat av att ändra autentiseringstypen i Tableau Bridge](#bridge-consequences)
- [XML-datakrav](#xml-data-reqs)

**Obs!** Separat konfiguration och appintegrering krävs för att aktivera SAML-autentisering för Tableau Cloud och TCM.

## Krav på identitetsleverantör (IdP) för konfiguration av Tableau

Du behöver följande för att konfigurera Tableau Cloud eller TCM för SAML:

- **Enkel inloggning med flerfaktorsautentisering är aktiverat.** Från och med februari 2022 krävs flerfaktorsautentisering (MFA) via er SAML-identitetsprovider (IdP) för enkel inloggning för Tableau.
    
    > [!WARNING]
    > 
    > **Viktigt:** Utöver dessa krav rekommenderar vi att ett konto skapas med behörighet som platsadministratör och som alltid är konfigurerat för [TableauID med flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm). I händelse av problem med SAML eller IdP säkerställer ett dedikerat Tableau-konto med flerfaktorsautentisering att du alltid har tillgång till platsen.
- Administratörsåtkomst till Tableau Cloud\-platsen eller -klienten. Du måste ha administratörsbehörighet till den Tableau Cloud\-plats eller -klient som du vill aktivera SAML på.
- Lista över användare som kommer att använda enkel inloggning för att komma åt Tableau Cloud eller TCM. Du bör sammanställa användarnamnen (i e-postadressformat) för de användare som du vill tillåta enkel inloggning (SSO) för i Tableau.
- IdP-konto som stöder SAML 2.0. Du behöver ett konto hos en extern identitetsleverantör. Några exempel är PingFederate, SiteMinder och Open AM. IdP måste stödja SAML 2.0. Du måste ha administratörsåtkomst till det kontot.
- SHA256 används som signeringsalgoritm. Från och med maj 2020 blockerar Tableau IdP-kontroller och certifikat som är signerade med SHA-1-algoritmen.
- IdP-leverantör som stöder import och export av XML-metadata. Även om en manuellt skapad metadatafil kan fungera, kan Tableaus tekniska support inte hjälpa till att generera filen eller felsöka den.
- IdP-leverantör som tillämpar en maximal tokenlivslängd på 24 dagar eller mindre (2 073 600 sekunder). Om IdP:n tillåter en maximal tokenlivslängd som är en längre än den maximala livslängden som är inställd i Tableau (2 073 600 sekunder) identifierar Tableau inte token som giltig. Om detta inträffar får användarna felmeddelanden (_Inloggningen misslyckades. Försök igen._) när de försöker logga in på Tableau Cloud eller TCM.

## Anteckningar och krav för SAML-kompatibilitet

- Serviceleverantör eller IdP initierad: Tableau har stöd för SAML-autentisering som börjar hos identitetsleverantören (IdP) eller serviceleverantören.
- **Enkel utloggning (SLO):** Tableau har stöd för enkel utloggning som initieras av både serviceleverantören och identitetsleverantören.
    
    **Obs!** Hämta SLO-URL:en för platsen eller klienten genom att ladda ner och hänvisa till XML-metadatafilen som Tableau Cloud-platsen eller -klienten genererar. Du hittar filen genom att gå till _en_ av följande platser.
    
    - I Tableau Cloud: Inställningar > Autentisering > Ny konfiguration eller Redigera konfiguration.
    - I TCM: Inställningar > Autentisering.
- tabcmd och REST API: För att använda [tabcmd](https://help.tableau.com/current/online/sv-se/tabcmd.htm) eller [Tableau REST API](https://help.tableau.com/current/api/rest_api/sv-se/help.htm "Öppnar hjälpen för REST API på en ny flik") måste användarna logga in på Tableau Cloud med en personlig åtkomsttoken. För att använda [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/sv-se/reference/index.html "Öppnar hjälpen för TCM REST API på en ny flik.") måste användarna logga in på TCM med en personlig åtkomsttoken.
- Krypterade kontroller: Tableau har antingen stöd för klartext eller krypterade kontroller.
- **Omkonfiguration av Tableau Bridge krävs**: Tableau Bridge har stöd för SAML-autentisering, men en autentiseringsändring kräver omkonfiguration av Bridge-klienten. Mer information finns i [Resultat av att ändra autentiseringstypen i Tableau Bridge](#bridge-consequences).
- **Obligatorisk signaturalgoritm**: Tableau Cloud eller TCM kräver signaturalgoritmen SHA256 (eller senare) för alla nya SAML-certifikat.
- **RSA-nyckel och ECDSA-kurvstorlekar:** IdP-certifikatet måste ha antingen en RSA-nyckelstyrka på 2048 eller en ECDSA-kurvstorlek på 256.
- **Attributet NameID**: Tableau kräver attributet NameID i SAML-svaret.
- **Anpassade domäner:** Om du konfigurerar en [Använda en anpassad domän med Tableau Cloud](https://help.tableau.com/current/online/sv-se/custom_domain.htm) för din Tableau Cloud-plats måste du uppdatera både entitets-ID:t för Tableau Cloud och ACS-URL:en i IdP:ns programinställningar så att de motsvarar den anpassade domänen. Om din anpassade domän till exempel är `analytics.example.com` ska du uppdatera dessa webbadresser så att de innehåller den domänen i stället för standardwebbadresserna för Tableau Cloud.

## Använda enkel inloggning för SAML i Tableau-klientprogram

**Obs!** Gäller enbart Tableau Cloud.

Tableau Cloud\-användare med SAML-inloggningsuppgifter kan även logga in på sin plats från Tableau Desktop eller Tableau Mobile-appen. För bästa kompatibilitet rekommenderar vi att versionen av Tableaus klientprogram är densamma som för Tableau Cloud.

Vid anslutning till Tableau Cloud från Tableau Desktop eller Tableau Mobile används en anslutning som initierats av serviceleverantören.

### Omdirigera autentiserade användare tillbaka till Tableau-klienter

När en användare loggar in i Tableau Cloud (via ett arbetsflöde som initieras av serviceleverantören) skickar Tableau Cloud en SAML-begäran (`AuthnRequest`) till identitetsprovidern, som inkluderar Tableau-programmets **RelayState**\-värde. Om användaren har loggat in i Tableau Cloud från en Tableau-klient som Tableau Desktop eller Tableau Mobile är det viktigt att RelayState-värdet returneras inom identitetsproviderns SAML-svar tillbaka till Tableau för att dirigera användarna till en specifik Tableau-resurs.

När användaren initierar inloggningsprocessen för Tableau Cloud direkt från identitetsprovidern (via ett arbetsflöde som initieras av identitetsprovidern) kan identitetsprovidern inkludera ett **RelayState-värde** i SAML-svaret för att dirigera användarna till en specifik Tableau-resurs. RelayState-värdet kan till exempel ställas in på `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`.

När RelayState-värdet inte returneras korrekt i de här scenarierna dirigeras användaren till sin Tableau Cloud\-startsida i webbläsaren, istället för att omdirigeras tillbaka till programmet han eller hon loggade in från.

Arbeta med identitetsprovidern och det interna IT-teamet för att bekräfta att det här värdet inkluderas som en del av identitetsproviderns SAML-svar.

### Resultat av att ändra autentiseringstypen i Tableau Bridge

När du ändrar platsens autentiseringstyp eller byter identitetsleverantör måste utgivare som använder Tableau Bridge för schemalagda extraktuppdateringar ta bort länken till Bridge-klienten och lägga till den igen för att sedan autentisera om med den nya metoden eller den nya identitetsleverantören.

För äldre scheman tas alla datakällor bort när länken till Bridge-klienten tas bort, därför måste du ställa in uppdateringsscheman igen. För onlinescheman måste du konfigurera om Bridge-klientpoolen när du har länkat om klienten.

Att ändra autentiseringstyp påverkar inte livefrågor i Bridge eller uppdateringar som körs direkt från Tableau Cloud-platsen (t.ex. för underliggande data i molnet).

Vi rekommenderar att du meddelar Bridge-användare om ändringar av platsautentisering innan du implementerar dem. Annars kommer de att märka det genom autentiseringsfel från Bridge-klienten eller när klienten öppnas med ett tomt datakällsområde.

## XML-datakrav

SAML konfigureras med XML-metadatadokument som genereras av Tableau Cloud eller TCM och av IdP. Under autentiseringsprocessen utbyter IdP och Tableau autentiseringsinformation med hjälp av dessa XML-dokument. Om XML inte uppfyller kraven kan fel uppstå när du konfigurerar SAML eller när användare försöker logga in.

### HTTP POST och HTTP REDIRECT

Tableau Cloud eller TCM har stöd för HTTP POST- och REDIRECT-förfrågningar för SAML-kommunikation. I XML-metadatadokument för SAML, som exporteras av identitetsprovidern, kan attributet `Binding` ställas in på följande:

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### Dynamiskt gruppmedlemskap med SAML-kontroller

**Obs!** Gäller enbart Tableau Cloud.

Från och med juni 2024 (Tableau 2024.2) kan du dynamiskt styra gruppmedlemskap genom anpassade anspråk som ingår i SAML XML-svaret som skickas av identitetsprovidern, förutsatt att SAML är konfigurerad och funktionsinställningen är aktiverad.

När den är konfigurerad skickar identitetsprovidern SAML-kontrollen som innehåller två anpassade gruppmedlemskapsanspråk under användarautentiseringen: grupp (`https://tableau.com/groups`) och gruppnamn (till exempel ”Group1” och ”Group2”) att kontrollera användarens åtkomst till. Tableau validerar kontrollen och möjliggör sedan åtkomst till grupperna och innehållet vars behörigheter är beroende av dessa grupper.

Mer information finns i [Dynamiskt gruppmedlemskap med intyg](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm#assertions) .

**Exempel på SAML XML-svar**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### Användarattribut i SAML-kontroller

**Obs!** Gäller enbart Tableau Cloud.

Från och med oktober 2025 (Tableau 2025.3) kan du, när alternativet är konfigurerat och kapacitetsinställningen är aktiverad, skicka attributkontroller från det SAML XML-svar som identitetsprovidern skickar till Tableau Cloud vid inloggning. Du kan använda de här användarattributen tillsammans med Tableaus funktioner för användarattribut (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) för dynamisk styrning och anpassning av innehåll. Tableau validerar kontrollen och tilldelar sedan åtkomst till innehållet.

Mer information finns i [Anpassa och styra dataåtkomst med hjälp av användarattribut](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#user_attributes).

**Exempel på SAML XML-svar**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>