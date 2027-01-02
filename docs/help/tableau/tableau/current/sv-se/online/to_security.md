---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bb8051c963de42877b68c3de532eb854dde79a0d1e664f47971178996e61cb9
title: Säkerhet i molnet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_security.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9016ed548c317b2bdbad4e0c8f7b118abcba9675685db92161aa95c5f65d5d7
description: Overview of security features in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerhet i molnet

Tableau förstår att data är bland de mest strategiska och viktigaste resurserna som en organisation har. Vi ger upprätthållandet av säkerhet och integritet för våra kunders data högsta prioritet. Med Tableau-funktioner för säkerhet i företagsklass hanterar du driftsäkerhet, användarsäkerhet, programsäkerhet, nätverkssäkerhet och datasäkerhet.

Mer information finns i följande resurser på Tableaus webbplats ([https://www.tableau.com](https://www.tableau.com)):

- Faktabladet [Tableau Cloud – säkerhets i molnet](http://www.tableau.com/sv-se/learn/whitepapers/tableau-online-security-cloud).
- [Tableau Cloud tips: A security checklist for publishing data to the cloud](https://www.tableau.com/sv-se/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Om du loggar in på Tableau Cloud med TableauID-uppgifter kan du även använda dessa uppgifter för att logga in på Tableaus webbplats.

## Driftsäkerhet

Infrastrukturen för Tableau Cloud hanteras på ett SAS-70-kompatibelt datacenter, som tillhandahåller ett flertal kontroller och skydd för kunddata.

Dina data är dina egna, även när de lagras i Tableau Cloud. Endast auktoriserade användare har tillgång till data och arbetsböcker som lagras i Tableau Cloud. Tableau-medarbetare och andra Tableau-kunder har inte tillgång.

Tableau har tillgång till och kan övervaka mätvärden som har att göra med systemanvändning, kontostatus och prestanda.

## Användarsäkerhet

De enda personer som har åtkomst till din plats och ditt innehåll är de användare som platsadministratörer eller molnadministratörer lägger till. Om en användare inte längre är auktoriserad i ditt system, tar du helt enkelt bort den personens användarkonto för att återkalla åtkomst till Tableau Cloud och ditt innehåll som lagras där.

Tableau Cloud använder en timeout efter en inaktiv period på två timmar. Det innebär att användare måste autentisera på nytt när de inte har använt Tableau Cloud på två timmar. Värdet för timeouten efter en inaktiv period är en systeminställning som inte kan ändras.

### Tableau-konto

Ditt Tableau-konto ger säker och enhetlig autentisering till Tableaus webbplats och tjänster.

Här är några av säkerhetsfunktionerna för Tableau-konton:

- Användarinloggning säkras av HTTPS.
- Konton låses under en viss tidsperiod vid upprepade misslyckade inloggningsförsök.
- Konton valideras genom användarens e-post för att intyga identiteten.
- Lösenord skyddas med hjälp av kryptografi. Tableau-medarbetare och underleverantörer har inte tillgång till lösenord i klartext.
- Flerfaktorsautentisering kan aktiveras för konton som använder Tableau-autentisering.

Platsadministratörer och molnadministratörer i Tableau Cloud har möjlighet att använda din organisations identitetsprovider för extra kontroll och användarvänlighet. Mer information finns i [Autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) och [Tableau Cloud Manager-autentisering](https://help.tableau.com/current/online/sv-se/cloud_manager_auth.htm).

### Roller och behörigheter

En roll är en uppsättning behörigheter som tillämpas på ett projekt, en arbetsbok eller en datakälla för att hantera interaktioner med användare. Det finns ett stort antal specifika behörigheter tillgängliga för varje resurs: visa, skapa, redigera, ändra, ta bort och många fler.

## Nätverkssäkerhet

**Viktigt:** Från och med versionerna 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) och juni 2025 (Tableau Cloud) använder Tableau OpenSSL 3.4.x och säkerhetsnivå 2.Säkerhetsnivå 2 kräver nycklar på 2 048 bitar eller längre.Alla befintliga säkerhetsnycklar på nivå 1 fungerar inte längre och du måste generera och driftsätta ett nytt nyckelpar.Om du har genererat nycklar med en längd på minst 2 048 bitar, som rekommenderat, behöver du inte vida någon åtgärd.Mer information om att generera nycklar finns i [Generera en SSL-nyckel](https://help.tableau.com/current/server/sv-se/ssl_cert_create.htm#generate-a-key) i Server-hjälpen.

All kommunikation mellan användare och Tableau Cloud krypteras med SSL för säker överföring av data. Tableau Cloud har stöd för TLS 1.2 och senare. Mer information om TLS-stöd finns i [Tableau Community](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). Ett antal olika krypteringstekniker säkerställer säkerheten från webbläsare till server till lagringsplats och tillbaka. Dessutom har Tableau Cloud inte stöd för HTTP/1.0 efter migreringen till Salesforces [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). Kunderna måste använda HTTP/1.1 eller senare för förbättrad prestanda och säkerhet. Slutligen har Tableau många inbyggda säkerhetsmekanismer som bidrar till förebyggandet av förfalskning, kapning och SQL-injektionsattacker, och det testar aktivt och reagerar på nya hot med månatliga uppdateringar.

## Programsäkerhet

Tableau Cloud\-miljön hanteras på en multitenant-konfiguration som tillhandahåller separation av användare, data och metadata mellan kunder.

### E-postaviseringar

Tableau använder domänbaserad meddelandeautentisering, rapportering och överensstämmelse (DMARC) för att förbättra e-postsäkerheten. DMARC, ett system för e-postvalidering som skyddar både avsändare och mottagare mot skräppost, nätfiske och förfalskning, fungerar med protokollen SPF (Sender Policy Framework) och DKIM (DomainKeys Identified Mail) för att instruera e-postservrar om hur de ska hantera oautentiserade e-postmeddelanden. DMARC hjälper till exempel till att förhindra obehöriga avsändare från att skicka e-postmeddelanden som felaktigt påstår sig komma från Tableau, vilket skyddar användarna samtidigt som Tableaus e-postmeddelanden förblir betrodda och levereras på ett tillförlitligt sätt.

DMARC är aktiverat som standard för alla e-postmeddelanden från Tableau, inklusive Tableau Cloud Manager och platsinbjudningar, mätvärden, datadrivna aviseringar, uppdateringsfel och så vidare.

## Datasäkerhet

Tableau Cloud eliminerar behovet av VPN:er och tunnlar i företagsmiljön. Många datakällor kan samlas in som extrakt och sedan uppdateras med jämna mellanrum. För att använda automatiska uppdateringar måste du bädda in inloggningsuppgifter i anslutningsinformationen för datakällan. När det gäller datakällor för Google och Salesforce.com kan du bädda in inloggningsuppgifter i form av OAuth 2.0-åtkomsttoken.

Du kan definiera ytterligare säkerhet i arbetsböckerna och datakällorna genom att lägga till filter för användare och datakälla. Tableau tillhandahåller även kapaciteten Användarfilter, med vilken du kan aktivera datasäkerhet på radnivå med hjälp av användarnamnet, gruppen eller det fullständiga namnet för den aktuella användaren. Med användarfilter kan du ställa in ett filter för dina data baserat på identiteten på personen som visar de aktuella data. Till exempel kan försäljningschefen i region Väst se resultat för försäljning i Väst men inte för andra regioner. Du ställer in användarfilter när du publicerar arbetsböcker och datakällor från Tableau Desktop.

Information om vilka alternativ du kan använda för att implementera säkerhet på radnivå i Tableau finns i [Översikt över säkerhetsalternativ på radnivå i Tableau](https://help.tableau.com/current/online/sv-se/rls_options_overview.htm).

### HIPAA-efterlevnad

Tableau Cloud Efterlever Health Information and Portability Accountability Act (HIPAA) och kan erbjudas på ett HIPAA-kompatibelt sätt för att möta behoven hos användare inom hälsovård och biovetenskap. Mer information finns i faktabladet ”Tableau Cloud and the HIPAA Security Rule” på [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

### PCI-DSS-efterlevnad

Tableau Cloud uppfyller kraven i PCI-DSS 4.0 (Payment Card Industry Data Security Standard). Tableaus PCI-DSS-efterlevnad bygger på modellen med delat ansvar. Den här modellen kräver att både Tableau Cloud, tjänsteleverantören och kunderna tar sitt ansvar för att miljön ska vara helt PCI-DSS-kompatibel. Mer information om Tableau Clouds åtaganden och ansvarsområden, samt viktiga överväganden vad gäller modellen med delat ansvar för att uppfylla alla krav, finns i blogginlägget [Keep Payment and Cardholder Data Secure with PCI-DSS Compliance for Tableau Cloud](https://www.tableau.com/sv-se/blog/tableau-cloud-pci-dss-compliant) och i blogginlägget ”Tableau Cloud PCI DSS White Paper (EN)” på [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

## Dataplats

Tableau Cloud finns på Salesforces [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).

Tableau Cloud är strukturerat så att du kan välja regionen där platsen och dess data lagras. Som en ny kund kan du välja en av följande regioner under platskonfigurationsprocessen: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Område</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Region</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asien</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asien och stillahavsområdet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapore</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sydkorea</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tyskland</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Schweiz</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Storbritannien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Nordamerika</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kanada</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quebec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">USA öst</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">USA väst</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td></tr></tbody></table>

Om så krävs kan du migrera den befintliga platsen till en annan region genm platsmigreringsprocessen. Kontakta din Tableau Sales Account Manager för att begära denna ändring.

Platsen säkerhetskopieras i den valda regionen med jämna mellanrum. Du kan bekräfta platsen genom att logga in på Tableau Cloud, notera värdnamnet i början av URL:en och sedan jämföra den med kolumnen **Platsens plats** i [IP-adresser i för auktorisering av dataleverantörer](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#safelist). Till exempel motsvarar URL:er som börjar med **10ax**, **10ay**, **10az**, **us-west-2b** och **prod-uswest-c** regionen USA väst – Oregon. Data som motsvarar en plats i regionen USA väst – Oregon lagras och säkerhetskopieras i Oregon.

- Information om hur du begär en ny plats finns på produktsidan för [Tableau Cloud](https://www.tableau.com/sv-se/products/cloud-bi).
- Mer information om underhållsschemat för Tableau Cloud finns i [Systemunderhåll för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_maintenance_schedule.htm).

## Se även

[Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm)

[Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm)

[Så fungerar SAML-autentisering](https://help.tableau.com/current/online/sv-se/saml.htm)

[Användarfilter](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#publish_userfilters.htm) (Tableau-hjälpen)