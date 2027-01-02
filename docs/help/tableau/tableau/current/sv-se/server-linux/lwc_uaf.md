---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d03850bd24add00c4fd79ebf516581405f9719ff6ac27ffdcc21a44ce5e7832c
title: Använd användarattributsfunktioner (UAF) med Lightning-webbkomponenter för Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2daeeb64d919e4be2131a7582bd26b1ef7075f604d14d5ec3fc08831aa169864
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[Hoppa till huvudinnehåll](#main-content)

# Använd användarattributsfunktioner (UAF) med Lightning-webbkomponenter för Tableau

Du kan använda användarattributsfunktioner (UAF) med dina Lightning-webbkomponenter (LWC) för Tableau-vyer och Tableau Pulse för att få fram specifika data baserat på attributen för användaren som tittar på en visualisering. [Användarattributsfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm) tillhandahåller säkerhet på radnivå, så att personer som tittar på din visualisering bara ser data som är relevanta för dem. Mer information om UAF finns i [Unlock the Power of Personalized Analytics with User Attribute Functions](https://www.tableau.com/sv-se/blog/unlock-power-personalized-analytics-user-attribute-functions) (på engelska).

Förutsättningar

- Enkel inloggning (SSO) med tokenautentisering är konfigurerat för Lightning-webbkomponenter för Tableau. Se [Konfigurera Lightning-webbkomponenter för Tableau och enkel inloggning (SSO) med tokenautentisering](https://help.tableau.com/current/server/sv-se/lwc_seamless_auth.htm).
- Tableau är konfigurerat till att samla in användarattribut i autentiseringsarbetsflöden. Se [Tillåt insamling av användarattribut](https://help.tableau.com/current/server/sv-se/lwc_seamless_auth.htm#allow-capture-of-user-attributes).
- Tableau-innehåll som ska bäddas in inkluderar [användarattributsfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm). Ett exempel på hur du använder användarattributsfunktioner i en Tableau-arbetsbok finns i [Ensure the content author includes user attribute functions](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions) (på engelska).

## Anspråksdefinitioner för Tableau-UAF i Salesforce

Med anspråksdefinitioner för Tableau-UAF kan du inkludera anspråk för användarattribut i JWT. Värdena för de här attributen kan hämtas från objekten Konto, Användare, Affärsmöjlighet eller Fall i Salesforce. När de används tillsammans med användarattributsfunktioner i Tableau-innehåll visas endast data som matchar de angivna attributen.

En Tableau-instrumentpanel kan till exempel konfigureras till att endast visa försäljningsdata där värdet i datakolumnen \[State/Province\] matchar ett av värdena i JWT-anspråket för attributet ”state”.

**Syntax**: USERATTRIBUTEINCLUDES(”attribute\_name”, förväntat värde))

**Exempel**: USERATTRIBUTEINCLUDES('state', \[State/Province\])

Att skapa en anspråksdefinition i Salesforce kan inkludera lämplig användarspecifik information i JWT. I det här exemplet kan attributet ”state” fyllas i med värden från konton där den aktuella användaren är kontoägare, genom att värden hämtas från fältet Billing State/Province.

**Exempel på anspråksdefinition**

- Definitionsnamn: state\_Account\_BillingState
- Attributnamn: state
- Målobjekt: Account
- Målobjektsfält: Billing State/Province
- Relation mellan användare och målobjekt: Current Viewer is the Account Owner (Aktuell användare är kontoägare)

Om en säljare till exempel äger konton i Washington, Oregon och Kalifornien kommer JWT att inkludera ett anspråk för ”state” med värdena \[WA, OR, CA\]. Tableau-instrumentpanelen skulle då endast visa data med \[State/Province\]-värden som matchar WA, OR eller CA.

## Stöd för externa användare i Experience Cloud

Funktioner för användarattribut (UAF) och värdmappning stöds för **externa användare** som använder Tableau via Experience Cloud-platser. Detta gör att Salesforce-attribut som är associerade med den inloggade externa användaren kan inkluderas i JWT, vilket möjliggör personliga Tableau-vyer baserade på användarens data.

Externa användare inkluderar autentiserade Experience Cloud-användare som partner- och kundcommunityanvändare. **Gästanvändare stöds inte.**

Så här säkerställer du korrekt funktion:

- Externa användare måste ha åtkomst till de relevanta poster som används av UAF och värdmappning.
- Följande objekt måste konfigureras till att tillåta extern åtkomst (till exempel offentlig och skrivskyddad):
    - Analystoken för UAF
    - Värdmappning
- UAF-anspråk måste skapas och konfigureras av en intern Salesforce-användare med konfigurationsåtkomst.

Med lämplig delningskonfiguration på plats kommer UAF och värdmappning att fungera på samma sätt för externa användare som de gör för interna användare.

## Skapa en definition

Följ de här stegen för att skapa en definition för användarattribut:

1. Välj kugghjulet i det övre högra hörnet av Salesforce-appen och sedan Setup (Konfigurera).
2. I den vänstra navigeringsrutan anger du ”Tableau” i sökrutan Snabbsökning.
3. Välj inställningssidan för Tableau UAF Claims Definition (Anspråksdefinition för Tableau-UAF).
4. Välj Create New (Skapa ny).
5. Fyll i definitionsvärdena:
    
    1. Definitionsnamn: Ange ett unikt namn. (Exempel: state\_Account\_BillingState)
    2. Attributnamn: Ange attributnamnet som anges av användarattributsfunktionen i Tableau. (Exempel: state)
    3. Målobjekt: Välj målobjektet som du vill hämta värdena från. Lightning-webbkomponenter från Tableau har för närvarande stöd för objekten User (Användare) och Account (Konto).
    4. Målobjektsfält: Välj fältet på målobjektet som du vill hämta värdena från. (Exempel: Billing State/Province)
    5. Relation mellan användare och målobjekt: Välj relationen mellan den aktuella användaren och målobjektet. (Exempel: Current Viewer is the Account Owner).
6. Välj Spara. Om du vill gå tillbaka till inställningssidan för anspråksdefinition för Tableau-UAF utan att spara kan du välja Cancel (Avbryt).

## Lägg till en definition på en sida för en Lightning-webbkomponent för Tableau

### Lightning-sidorna Start, App och Post

Så här lägger du till en definition:

1. Välj Välj ....
2. Använd pilarna för att flytta tillgängliga definitioner till fältet Valda.
3. Välj OK.
4. Upprepa detta för alla Tableau Lightning-webbkomponenter på samma sida. Mer information finns i [Faktorer att tänka på med flera komponenter på samma sida](#Consider).

### Experience Cloud-sidor och verktygsfältet

Tillhandahåll en kommaavgränsad lista med namn på UAF-anspråksdefinitioner. Om du vill kopiera definitionsnamn går du via Salesforce-appen till inställningssidan för Tableau UAF Claims Definition (Anspråksdefinition för Tableau-UAF) och väljer Copy (Kopiera).

### Faktorer att tänka på med flera komponenter på samma sida

Om flera Lightning-webbkomponenter för Tableau-vyer eller Tableau Pulse läggs till på samma sida måste varje komponent ha samma uppsättning UAF-definitionsnamn. Det är bara en av komponenterna som autentiseras till Tableau, och den sessionen används för att läsa in båda komponenterna. Det innebär att relevant information om användarattribut för båda komponenterna måste finnas i sessionen, oavsett vilken komponent som sköter autentiseringen.

Exempel:

- Om du har två komponenter för Tableau-vyer, där den ena behöver information om användarattribut från definition A och den andra behöver information om användarattribut från definition B, så måste båda komponenterna innehålla både definition A och definition B.
- Om en komponent för en Tableau-vy behöver definition A, men Tableau Pulse-komponenten på samma sida inte behöver någon information om användarattribut, så måste båda komponenterna innehålla definition A.

## Ta bort en definition

Följ de här stegen för att ta bort en definition för användarattribut:

1. Välj kugghjulet i det övre högra hörnet av Salesforce-appen och sedan Setup (Konfigurera).
2. I den vänstra navigeringsrutan anger du ”Tableau” i sökrutan Snabbsökning.
3. Välj inställningssidan för Tableau UAF Claims Definition (Anspråksdefinition för Tableau-UAF).
4. Välj Delete (Ta bort) för definitionen som du vill ta bort.

### Lightning-sidorna Start, App och Post

Om du tar bort en definition som redan har lagts till i en Lightning-webbkomponent för Tableau ska du uppdatera sidan i Lightning-appbyggaren för att uppdatera de tillgängliga definitionerna. Borttagna definitioner tas bort automatiskt.

### Experience Cloud-sidor och verktygsfältet

Borttagna definitioner tas inte bort automatiskt från komponentfältet Tableau LWC (Lightning-webbkomponent för Tableau). Borttagna definitioner i komponentfältet UAF Definition Namn (Definitionsnamn för UAF) kommer inte att orsaka problem, men skapar en onödig och förvirrande röra. Om du vill ta bort definitioner från komponentfältet Tableau LWC (Lightning-webbkomponent för Tableau) väljer du fältet UAF Definition Names (Definitionsnamn för UAF) och tar manuellt bort alla namn som inte längre används.