---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b7689bd3cc6140d393e0fa38edef5c896745a0e3306346a49c39fb180214132
title: Aktivera SAML-autentisering på en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_site.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecd0b8f434444d9b1979b3f364f96803de6b13c75bde72b9a9d7d3d24df6c98e
description: Enable SAML authentication on a Tableau Cloud site or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera SAML-autentisering på en plats eller i TCM

I det här ämnet beskriver vi hur du aktiverar SAML på platsen eller i Tableau Cloud Manager (TCM) och väljer användare med enkel inloggning (SSO). Det innehåller även steg för att växla från SAML till standardautentisering i Tableau. Innan du aktiverar SAML rekommenderar vi att du granskar [SAML-krav för Tableau Cloud](https://help.tableau.com/current/online/sv-se/saml_online_requ.htm), inklusive [Resultat av att ändra autentiseringstypen i Tableau Bridge](https://help.tableau.com/current/online/sv-se/saml_online_requ.htm#bridge-consequences).

**Obs!** Aktivering av SAML-autentisering för TCM kräver separat konfiguration och appintegrering från Tableau Cloud.

Det här avsnittet förutsätter att du känner till informationen i [Autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) och [Så här fungerar SAML-autentisering](https://help.tableau.com/current/online/sv-se/saml.htm).

## IdP-specifik konfigureringsinformation

Stegen längre fram i det här ämnet innehåller grundläggande steg som du kan använda tillsammans med identitetsproviderns dokumentation för att konfigurera SAML för Tableau Cloud\-platsen eller TCM. Du kan hämta IdP-specifika konfigurationssteg för följande IdP:er:

- [Konfigurera SAML med Microsoft Entra ID](https://help.tableau.com/current/online/sv-se/saml_config_azure_ad.htm)
- [Konfigurera SAML med AD FS](https://help.tableau.com/current/online/sv-se/saml_config_adfs.htm)
- [Konfigurera SAML med OneLogin](https://help.tableau.com/current/online/sv-se/saml_config_onelogin.htm)
- [Konfigurera SAML med PingOne](https://help.tableau.com/current/online/sv-se/saml_config_pingone.htm)
- [Konfigurera SAML med Okta](https://help.tableau.com/current/online/sv-se/saml_config_okta.htm)
- [Konfigurera SAML med Salesforce](https://help.tableau.com/current/online/sv-se/saml_config_salesforce.htm)

## Aktivera SAML

**För Tableau Cloud**

1. Logga in på Tableau Cloud\-platsen som platsadministratör och välj Inställningar > Autentisering.
2. På fliken Autentisering klickar du på knappen Ny konfiguration, väljer SAML i listrutan Autentisering och anger sedan ett namn för konfigurationen.
    
    ![Skärmbild av autentiseringsinställningar för Tableau Cloud-plats - sidan för ny konfiguration](/tableau/current/sv-se/online/sv-se/Img/saml_config_site3.png)
    
    **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).

**För TCM**

Alternativt kan du göra följande i TCM:

1. Logga in i TCM som molnadministratör och välj Inställningar > Autentisering.
2. Markera kryssrutan Aktivera ytterligare en autentiseringsmetod och välj SAML i listrutan Autentisering.
3. Klicka på listrutan Konfiguration (obligatoriskt).

## Konfigurationssteg för SAML

Det här avsnittet tar dig igenom konfigurationsstegen som visas på fliken Autentisering på inställningssidan i Tableau Cloud eller TCM.

**Obs!** För att slutföra denna process behöver du även den dokumentation som din IdP tillhandahåller. Leta efter ämnen som hänvisar till att konfigurera eller definiera en tjänsteleverantör för en SAML-anslutning, eller lägga till ett program.

Steg 1: Exportera metadata från identitetsprovidern

Gå till identitetsprovidern, logga in på ditt konto där och följ anvisningarna i identitetsproviderns dokumentation för att ladda ner deras metadata. Tableau Cloud eller TCM använder identitetsproviderns metadata för att ansluta till identitetsprovidern.

För steg 1 innehåller identitetsproviderns dokumentation också anvisningar om hur du tillhandahåller metadata till en tjänsteleverantör. Där hittar du information om hur du laddar ner en SAML-metadatafil eller så visas XML-koden där. Om den visar XML-kod ska du kopiera och klistra in koden i en ny textfil, och spara filen med filtillägget .xml.

Steg 2: Ladda upp metadata till Tableau

För Tableau Cloud: På sidan Ny konfiguration i Tableau Cloud importerar du den metadatafil (.xml) som du laddade ner från identitetsprovidern eller konfigurerade manuellt utifrån den XML-fil som tillhandahölls.

För TCM: På sidan Autentisering i TCM importerar du den metadatafil (.xml) som du laddade ner från identitetsprovidern eller konfigurerade manuellt utifrån den XML-fil som tillhandahölls.

**Obs!** 

- När du har laddat upp identitetsproviderns metadata fylls fälten Entitets-ID för identitetsprovider och Identitetsproviderns URL för enkel inloggning i automatiskt.
- Om du redigerar konfigurationen måste du ladda upp metadatafilen så att Tableau vet att rätt entitets-ID för identitetsprovidern och rätt URL för SSO-tjänsten används.
- Du kan använda knappen Rensa IdP-metadata om du behöver ladda upp en ny metadatafil.

Steg 3: Mappa attribut

Attribut innehåller information om bland annat autentisering och auktorisering för en användare.

**Obs!** Tableau Cloud eller TCM kräver attributet **NameID** i SAML-svaret. Du kan ange andra attribut för att mappa användarnamn i Tableau, men svarsmeddelandet måste innehålla attributet **NameID**.

- Användarnamn: (Obligatoriskt) Ange namnet på det attribut som lagrar användarnas användarnamn (e-postadresser).
- **E-postadress** (valfritt): Ange namnet på det attribut som innehåller e-postadressen som identitetsprovidern använder under autentiseringen för att användarna ska kunna ta emot meddelanden till en e-postadress som skiljer sig från användarnamnet. Attributet för e-postadress används endast i meddelandesyfte och inte för inloggning.
- **Visningsnamn:** (Valfritt men rekommenderas) Vissa IdP:er använder separata attribut för för- och efternamn, och andra lagrar det fullständiga namnet i ett attribut.
    
    Välj den knapp som motsvarar hur din IdP lagrar namnen. Om din IdP till exempel kombinerar för- och efternamn i ett attribut väljer du Visa namn och anger sedan attributnamnet.
    
    ![Skärmbild av steg 3 i konfigurationen av plats-SAML för Tableau Cloud – Mappa attribut](/tableau/current/sv-se/online/sv-se/Img/saml_config_site_match_assertions.png)

Steg 4: Välj standard för inbäddade vyer

**Obs!** Gäller enbart Tableau Cloud.

Välj den metod som användarna använder för att logga in på inbäddade vyer. Alternativen är att öppna ett separat popup-fönster som visar IdP:ns inloggningsformulär, eller att använda en infogad bildruta (iframe).

**Viktigt:** Eftersom iframes kan vara sårbara för _klickkapning_ stöder inte alla identitetsprovidrar inloggning via en iframe. Med klickkapning försöker angriparen lura användare att klicka eller mata in innehåll. De gör detta genom att visa sidan som ska angripas i ett transparent lager över en orelaterad sida. För Tableau Cloud kan en angripare försöka samla in användarautentiseringsuppgifter eller få en autentiserad användare att ändra inställningarna. Läs mer i [Klickkapning](https://www.owasp.org/index.php/Clickjacking) på webbplatsen för Open Web Application Security Project.

Om din IdP inte stöder inloggning via iframe väljer du Autentisera i ett separat popup-fönster.

Steg 4: Hämta Tableau-metadata (TCM)

För att skapa SAML-anslutningen mellan TCM och din identitetsprovider måste du utbyta nödvändiga metadata mellan de två tjänsterna. Du hämtar metadata från TCM på något av nedanstående sätt. Se SAML-konfigurationsdokumentationen från din IdP för att bekräfta rätt alternativ.

- Klicka på knappen Exportera metadata för att ladda ner en XML-fil som innehåller SAML-entitets-ID för Tableau Cloud, URL för konsumenttjänst för försäkran (ACS) samt X.509-certifikat.
- Välj Ladda ner certifikat om identitetsprovidern förväntar sig den information som krävs på ett annat sätt. Till exempel kan providern begära att du ska ange entitets-ID för Tableau Cloud, ACS-URL och X.509-certifikat på separata platser.

Steg 5: Hämta Tableau-metadata (Tableau Cloud)

För att skapa SAML-anslutningen mellan Tableau Cloud och din IdP måste du utbyta nödvändiga metadata mellan de två tjänsterna. Du hämtar metadata från Tableau Cloud på något av nedanstående sätt. Se SAML-konfigurationsdokumentationen från din IdP för att bekräfta rätt alternativ.

- Klicka på knappen Exportera metadata för att ladda ner en XML-fil som innehåller SAML-entitets-ID för Tableau Cloud, URL för konsumenttjänst för försäkran (ACS) samt X.509-certifikat.
- Välj Ladda ner certifikat om identitetsprovidern förväntar sig den information som krävs på ett annat sätt. Till exempel kan providern begära att du ska ange entitets-ID för Tableau Cloud, ACS-URL och X.509-certifikat på separata platser.
    
    ![Riktlinjer för att exportera eller kopiera metadata från Tableau Cloud.](/tableau/current/sv-se/online/sv-se/Img/saml_site_auth_step1_online.png)

Steg 5: Konfigurera identitetsprovidern (TCM)

I steg 5 använder du anvisningarna i identitetsproviderns dokumentation för att skicka TCM-metadata.

Steg 6: Konfigurera identitetsprovidern (Tableau Cloud)

I steg 6 använder du anvisningarna i identitetsproviderns dokumentation för att skicka in Tableau Cloud\-metadata.

Steg 6: Testa konfigurationen och felsök SAML (TCM)

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

Om du inte lyckas logga in i TCM ska du börja med de felsökningssteg som föreslås på sidan Autentisering. Om du inte kan lösa problemet med hjälp av de här stegen går du till [Felsöka SAML](https://help.tableau.com/current/online/sv-se/saml_trouble.htm).

Steg 7: Testa konfigurationen och felsök SAML (Tableau Cloud)

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

Om du inte lyckas logga in i Tableau Cloud ska du börja med de felsökningssteg som föreslås på sidan Ny konfiguration. Om du inte kan lösa problemet med hjälp av de här stegen går du till [Felsöka SAML](https://help.tableau.com/current/online/sv-se/saml_trouble.htm).

Hantera användare

Välj befintliga Tableau Cloud\- eller TCM-användare eller lägg till nya användare som du vill godkänna för enkel inloggning.

När du lägger till eller importerar användare anger du även deras autentiseringstyp. På sidan Användare kan du ändra användarnas autentiseringstyp när som helst efter att ha lagt till dem.

Du hittar mer information i en av följande artiklar:

- [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm) eller [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm) för Tableau Cloud
- [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm) för TCM.

Standardautentiseringstyp för inbäddade vyer

**Obs!** Gäller enbart Tableau Cloud.

- Låt användarna välja autentiseringstyp
    
    När det här alternativet har valts stöds bara ett popup-fönster. I det här popup-fönstret visas två inloggningsalternativ när en vy är inbäddad: en inloggningsknapp som använder autentisering med enkel inloggning och en länk för att använda Tableau-inloggningsuppgifter som alternativ.
    
    **Tips:** Med det här alternativet måste användarna veta vilket inloggningssätt de ska välja. I det meddelande du skickar till användarna när du har lagt till dem på platsen för enkel inloggning talar du om för dem vilken typ av autentisering som ska användas för olika inloggningsscenarier. Till exempel inbäddade vyer, Tableau Desktop, Tableau Bridge, Tableau Mobile, och så vidare.
- Tableau-inloggning med flerfaktorsautentisering
    
    Med det här alternativet måste användarna logga in med Tableau-inloggningsuppgifter med flerfaktorsautentisering även om SAML är aktiverat på platsen. Om användarna loggar in med Tableau med flerfaktorsautentisering måste de ange en verifieringsmetod för att bekräfta identiteten varje gång de loggar in på Tableau Cloud. Läs mer i [Flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm).
- Lista över autentiseringskonfigurationer
    
    Om ett specifikt konfigurationsalternativ har valts är det den inställning du har konfigurerat i steg 6 ovan för den namngivna konfigurationen som styr hur användarna kan logga in på inbäddade vyer.

## Använd Tableau-autentisering

Om en plats eller klient är konfigurerad för SAML kan du ställa in att ska kräva att vissa eller alla användare loggar in med Tableau-inloggningsuppgifter.

- Om du inte längre vill att en identitetsprovider ska hantera autentiseringen eller kräva att alla användare loggar in med sina Tableau-inloggningsuppgifter kan du ändra autentiseringstyp på plats- eller klientnivå. Läs mer i [Ändra platsens autentiseringstyp](#auth_type_site) nedan.
- Om du vill aktivera SAML för vissa användare men kräva att andra använder Tableau kan du ändra autentiseringstyp på användarnivå. Mer information finns i [Ange användarautentiseringstyp](https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm).

### Ändra platsens autentiseringstyp

**För Tableau Cloud**

Från och med januari 2025 (Tableau 2024.3) kan du aktivera flera autentiseringstyper och metoder på en plats. För att ändra vilken autentisering du vill ha tillgänglig på platsen aktiverar eller inaktiverar du autentiseringskonfigurationerna.

1. Logga in på Tableau Cloud-platsen som platsadministratör.
2. Välj Inställningar > Autentisering.
3. Inaktivera eller aktivera autentiseringskonfigurationer för platsen genom att klicka på menyn Åtgärder och välja Inaktivera eller Aktivera.

När du inaktiverar SAML-konfigurationen bevaras metadata och IdP-information, så att du inte behöver konfigurera SAML-anslutningen med IdP igen om du vill aktivera den på nytt.

**För TCM**

1. Logga in på TCM som molnadministratör.
2. Välj Inställningar > Autentisering.
3. Avmarkera kryssrutan Aktivera ytterligare en autentiseringsmetod.

## Uppdatera SAML-certifikat

Certifikatet som används för Tableaus platsmetadata tillhandahålls av Tableau och kan inte konfigureras. Om du vill uppdatera certifikatet för SAML måste du överföra ett nytt certifikat till identitetsleverantören och utbyta metadata med Tableau Cloud igen.

**För Tableau Cloud**

1. Logga in på platsen som platsadministratör och välj Inställningar > Autentisering.
2. Under Autentiseringstyper går du till den SAML-konfiguration du vill uppdatera, klickar på menyn Åtgärder och väljer Redigera.
3. Öppna en ny flik eller ett nytt fönster och logga in på IdP-kontot.
4. Använd instruktionerna i IdP:s dokumentation för att ladda upp ett nytt SAML-certifikat.
5. Hämta den nya XML-metadatafilen som ska användas med Tableau Cloud.
6. Gå tillbaka till sidan Redigera konfiguration i Tableau Cloud och ladda upp metadatafilen som du laddade ner från identitetsprovidern i steg 2.
7. Rulla neråt på sidan och klicka på knappen Spara och fortsätt.

**För TCM**

1. Logga in i TCM som molnadministratör och välj Inställningar > Autentisering.
2. Välj SAML > Konfiguration (obligatoriskt) i listrutan Autentisering.
3. Öppna en ny flik eller ett nytt fönster och logga in på IdP-kontot.
4. Använd instruktionerna i IdP:s dokumentation för att ladda upp ett nytt SAML-certifikat.
5. Hämta den nya XML-metadatafilen som ska användas med TCM.
6. Gå tillbaka till sidan Autentisering i TCM och ladda upp metadatafilen som du laddade ner från identitetsprovidern i steg 2.
7. Rulla neråt på sidan och klicka på knappen Spara och fortsätt.

## Anpassa och styra dataåtkomst med hjälp av användarattribut

Användarattribut är metadata för användare som definieras av din organisation. Användarattribut kan användas för att bestämma åtkomst i en vanlig auktoriseringsmodell med attributbaserad åtkomstkontroll (ABAC). Alla data i användarprofilen kan användas som användarattribut, inklusive jobbroller, avdelningsmedlemskap, chefsnivå och så vidare. De kan också associeras med användarkontexter vid körning, till exempel varifrån användaren loggat in eller användarens språkinställningar.

Genom att använda användarattribut i arbetsflödet kan du styra och anpassa användarupplevelsen genom dataåtkomst och personanpassning.

- **Dataåtkomst:** Användarattribut kan användas för att tillämpa datasäkerhetspolicyer. Det säkerställer att användare endast kan se data som de har behörighet att se.
- **Personanpassning**: Du kan anpassa innehållet utifrån användarattribut som plats och roll så att endast information som är relevant för användaren visas, vilket gör det lättare för användarna att hitta den information de behöver.

**Sammanfattning av stegen för att använda användarattribut**

Processen för att aktivera användarattribut i ett arbetsflöde kan sammanfattas i följande steg:

1. Aktivera inställningen för användarattribut
2. Ta med användarattribut i kontrollen
3. Se till att innehållsutvecklaren tar med funktioner för användarattribut och relevanta filter
4. Granska innehållet

### Steg 1: Aktivera inställningen för användarattribut

Av säkerhetsskäl valideras användarattribut endast i ett autentiseringsarbetsflöde när inställningen för användarattribut har aktiverats av en platsadministratör.

1. Logga in i Tableau Cloud och klicka på Inställningar > Autentisering.
2. Under rubriken Kontrollera användaråtkomst i autentiseringsarbetsflöden markerar du kryssrutan Aktivera insamling av användarattribut i autentiseringsarbetsflöden.

Mer information om platsinställningar finns i [Kontrollera användaråtkomst i autentiseringsarbetsflöden](https://help.tableau.com/current/online/sv-se/sites_add.htm#user-attributes).

### Steg 2: Ta med användarattribut i kontrollen

Se till att kontrollen innehåller användarattributen.

**Obs!** För attribut i SAML-svar gäller en längdbegränsning på 4096 tecken, med undantag för attributen `scope` och `scp`. Om attributen i svaret, inklusive användarattribut, överskrider den här gränsen kommer Tableau ta bort attributen och skicka attributet `ExtraAttributesRemoved` i stället. Innehållsutvecklaren kan sedan skapa en beräkning med attributet `ExtraAttributesRemoved` för att avgöra hur innehållet ska visas för användarna när attributet har identifierats.

**Exempel**

Anta att du har en anställd, Fred Suzuki, som är en chef som arbetar i den södra regionen. Du vill vara säker på att Fred bara får se data för den södra regionen när han granskar rapporter. I ett sådant scenario skulle du kunna ta med användarattributet Region i SAML-svaret, som i exemplet nedan.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Steg 3: Se till att innehållsutvecklaren tar med attributfunktioner

Se till att innehållsutvecklaren tar med funktioner för användarattribut och tillhörande filter för att styra vilka data som ska visas i innehållet. För att säkerställa att användarattributskontrollerna skickas till Tableau ska innehållet innehålla en av följande funktioner för användarattribut:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Vilken av funktionerna innehållsutvecklaren använder beror på om användarattributen väntas returnera ett eller flera värden. Mer information om de här funktionerna och exempel på användning av dem finns i avsnittet [Användarfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm#user_attributes) i Tableau-hjälpen.

**Obs!**

- Förhandsgranskning av innehållet med de här funktionerna är inte tillgänglig när innehåll skapas i Tableau Desktop eller Tableau Cloud. Funktionen returnerar NULL eller FALSE. För att säkerställa att användarfunktionerna fungerar som förväntat rekommenderar vi att utvecklaren granskar funktionerna när innehållet har gjorts tillgängligt.
- För att säkerställa att innehållet återges som förväntat kan innehållsutvecklaren överväga att ta med en beräkning som 1) söker efter attributet `ExtraAttributesRemoved`: och 2) bestämmer vad som ska göras med innehållet om attributet förekommer, till exempel visa ett meddelande. Det är endast när attributen i SAML XML-svaret är längre än 4 096 tecken som Tableau lägger till attributet `ExtraAttributesRemoved` och tar bort alla andra attribut (förutom `scp` och `scope`). Det görs för att säkerställa optimala prestanda och ta hänsyn till begränsningar i lagringsutrymmet.

**Exempel**

Som fortsättning på exemplet i [Steg 2: Ta med användarattribut i kontrollen](#step_pass_user_attribute) ovan skulle utvecklaren kunna skicka anspråket för användarattributet ”Region” till en arbetsbok genom att ta med attributet `USERATTRIBUTEINCLUDES`. Till exempel, `USERATTRIBUTEINCLUDES('Region', [Region])`där ”Region” är ett användarattribut och \[Region\] är en datakolumn. Utvecklaren kan använda den nya beräkningen för att skapa en tabell med chefs- och försäljningsdata. När beräkningen läggs till returnerar arbetsboken som förväntat värdet False.

![](/tableau/current/sv-se/online/sv-se/Img/uaf_calc_view.png)

För att endast visa de data som är associerade med den södra regionen i den inbäddade arbetsboken kan utvecklaren skapa ett filter och anpassa det så att det visar värden när den södra regionen har värdet True. När filtret tillämpas blir arbetsboken som förväntat tom, eftersom funktionen returnerar False, och filtret är anpassat för att endast visa värden som är True.

![](/tableau/current/sv-se/online/sv-se/Img/uaf_filter_view.png)

### Steg 4: Granska innehållet

Granska och validera innehållet.

**Exempel**

För att avsluta exemplet från [Steg 3: Se till att innehållsutvecklaren tar med attributfunktioner](#step_include_uaf) ovan kan du se att försäljningsdata i vyn har anpassats för Fred Suzuki eftersom hans användarkontext är den södra regionen.

![](/tableau/current/sv-se/online/sv-se/Img/uaf_embedded_view_south.png)

Chefer från regioner som ingår i arbetsboken ser värdet som är associerat med deras egen region. Sawdie Pawthorne från den västra regionen skulle till exempel se data som är specifika för hennes region.

![](/tableau/current/sv-se/online/sv-se/Img/uaf_embedded_view_west.png)

Chefer vars regioner inte ingår i arbetsboken skulle se en tom arbetsbok.

### Kända problem och begränsningar

Det finns några kända problem och begränsningar som du bör tänka på när du arbetar med funktioner för användarattribut.

#### Tomma bilder vid användning av Tableau REST API

Tableau REST API-anropen [Query Preview Image](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_workbooks_and_views.htm#query_view_with_preview), [Query Workbook Image](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_workbooks_and_views.htm#query_workbook_preview_image) och [Get Custom View Image](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_workbooks_and_views.htm#get_custom_view_image) returnerar tomma bilder.

#### Begränsningar

- Funktioner för användarattribut i publicerade datakällor (.pds) stöds inte.
- Funktioner för användarattribut i Tableau Bridge-arbetsflöden stöds inte.

## Se även

[Öppna platser från anslutna klienter](https://help.tableau.com/current/online/sv-se/to_connected_clients.htm)