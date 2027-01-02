---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 017c40ac3e43d21353535f89c768396d2957f104641d8f55775f3a76dd9c5ea0
title: Lägga till, byta namn på, ta bort eller aktivera platser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e754c982f3e344bd89b5a8314fb9c2d67b139014a4a90a983091c13df03bf358
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till, byta namn på, ta bort eller aktivera platser

I Tableau Cloud Manager (TCM) motsvarar platserna som du hanterar Tableau Cloud-platserna inom din organisation. Som standard innehåller en klient upp till tre platser, men den här kapaciteten ökar med olika licenstyper – upp till tio platser med en [Enterprise](https://help.tableau.com/current/online/sv-se/to_tab_enterprise_features.htm)\-licens och högst 50 platser med en [Tableau+](https://help.tableau.com/current/online/sv-se/to_tab_plus_features.htm)\-licens.

**Obs!** Multi-Site Pilot Program-kunder är inte berättigade att hantera flera platser med Tableau Cloud Manager. Kontakta din Tableau-kontorepresentant för mer information om funktionernas tillgänglighet.

Sidan Platser innehåller data för varje plats i din klient, inklusive platsens plats, antal användare och lagringsanvändning. I TCM kan du hantera platser och användare, men programmet omfattar inte styrningen av innehåll och platsinställningar. De funktionerna är reserverade för användare med rollen platsadministratör, som har nödvändig åtkomst och behörigheter på platsnivå.

I det här ämnet går vi igenom stegen för att lägga till nya platser och ändra befintliga platser i TCM.

## Lägga till platser

Som molnadministratör kan du utöka organisationens funktioner i Tableau Cloud genom att lägga till nya platser. Tableau rekommenderar att du skapar platser när du måste hantera en unik uppsättning användare och deras innehåll separat från andra användare. Överväg att skapa en plats för följande scenarier:

- **Miljöseparering:** För att skilja mellan utvecklings-, test- och produktionsmiljöer.
- **Projektisolering:** För projekt som kräver sekretess eller är fristående från befintliga projekt.
- **Regionala krav:** När du expanderar till nya regioner eller för att följa specifika datalagrings- och integritetslagar.

Följ de här stegen för att lägga till en plats:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Klicka på Ny plats på sidan Platser.
3. Fyll i fälten i dialogrutan Ny plats:
    
    ![](/tableau/current/sv-se/online/sv-se/Img/tcm_sites_new.png)
    
    1. **Platsnamn:** Namn på Tableau Cloud-platsen. Platsens namn kan vara namnet på din organisation eller ett specifikt team, till exempel ”Försäljning” eller ”Marknadsföring”. Genom att välja ett beskrivande namn kan användarna snabbt förstå platsens avsedda syfte.
        
        - Måste vara unikt inom Tableau Cloud Manager (TCM) och Tableau Cloud-datacentret som är värd för klienten.
        - Kan endast innehålla Unicode-bokstäver, -siffror och -tecken: `!@$%*.?-_,'()&/:#`.
        - Får inte överskrida 80 tecken.
    2. **Plats-URI:** Den URI (uniform resource identifier) som användarna anger för att logga in på platsen.
        
        - Måste vara unik för alla Tableau Cloud-datacenter.
        - Får bara innehålla bokstäver (`A-Z`, `a-z`), siffror (`0-9`), bindestreck (`-`) eller understreck (`_`).
        - Måste börja och sluta med en bokstav eller siffra.
    3. **Platsens plats:** Regionen eller podden där Tableau Cloud-platsen finns. Vi föreslår att du väljer den plats som ligger närmast din användarbas.
    4. **Initial platsadministratör:** E-postadress till den initiala platsadministratören. Lägg till dig själv som initial platsadministratör för att komma åt analyser och inställningar för platsen. Du kan lägga till andra platsadministratörer vid ett senare tillfälle.
4. Granska värdena och klicka på Skapa.

Den initiala platsadministratören får ett e-postmeddelande med anvisningar för att logga in på platsen. Mer information finns i [Logga in på Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_signin.htm).

### Konfigurera platsautentisering

Platsautentisering kan endast konfigureras av platsadministratörer, direkt på platsnivå. Om du är molnadministratör måste du även ha platsadministratörsbehörigheter för att kunna ändra autentiseringsinställningar. Mer information finns i [Konfigurera autentisering för Tableau Cloud-platser](https://help.tableau.com/current/online/sv-se/cloud_manager_auth.htm#configure-site-auth).

### Det går inte att lägga till en ny plats

Följande fel visas när du lägger till en plats i din klient:

_”Det gick inte att skapa platsen eftersom det inte finns någon tillgänglig kapacitet. Redigera standardgränserna för platser eller anpassa molngränserna och försök igen.”_

Det här problemet kan uppstå när det inte finns tillräckligt med kapacitet för att skapa den nya platsen. Varje plats i klienten kräver en kapacitetsallokering för att kunna köras. Du kan lösa det här problemet genom att referera till tabellen med minimikapacitetsgränser (som definieras av Tableau) och göra mer kapacitet tillgänglig för den nya platsen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapacitetstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimigräns för kapacitet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för extrakt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till extrakt-API:er</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för prenumerationer</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till publicerings-API:er&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för flöden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till VizQL Data Service-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualiseringar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-sammanfattningar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Om du vill tillgängliggöra mer kapacitet kan du flytta kapacitet från andra platser för att göra mer kapacitet tillgänglig.

1. Logga in på [Tableau Cloud Manager](https://cloudmanager.tableau.com/) som molnadministratör.
2. Gå till sidan Kapaciteter i den vänstra navigeringsrutan.
3. Klicka på knappen Anpassa platsgränser på sidan Kapaciteter.
4. Identifiera de plats- och kapacitetstyper som har kapacitet som du kan tillgängliggöra.
5. Ange ett värde eller välj nedåtpilen bredvid kapacitetstypen för att minska kapacitetsgränsen.
6. Klicka på Spara när du är klar.

När du har tillgängliggjort kapacitet genom att anpassa kapacitetsgränserna kan du testa att lägga till den nya platsen igen. Mer information om hur du lägger till platser finns i [Lägga till, byta namn på, ta bort eller aktivera platser](#).

## Byta namn på platser

Du kan byta namn på platser för att spegla förändringar i organisationen. När du byter namn på en plats uppdateras platsens URI (Uniform Resource Identifier), vilket medför att befintliga platsreferenser blir ogiltiga.

**Viktigt:** Att ändra ett platsnamn är en komplicerad process som påverkar åtkomsten till allt platsinnehåll. Efter ändringen måste platsadministratörer och användare uppdatera sina bokmärken, inbäddade vyer och externa appar med platsens nya URI.

Byt namn på en testplats först för att förstå vilken påverkan det har. Genom att testa kan du försäkra dig om att länkar och appar fungerar som de ska och du har tid att förbereda användarna innan du byter namn på produktionsplatser.

Följ de här stegen för att byta namn på en plats:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. På sidan Platser väljer du den plats som du vill byta namn på.
3. Klicka på menyn Åtgärder eller ellipsikonen (**...**) och välj Byt namn.
4. Fyll i fälten i dialogrutan Byt namn:
    
    1. **Nytt platsnamn:** Det nya namnet på Tableau Cloud-platsen.
        
        - Måste vara unikt inom Tableau Cloud Manager (TCM) och Tableau Cloud-datacentret som är värd för klienten.
        - Kan endast innehålla Unicode-bokstäver, -siffror och -tecken: `!@$%*.?-_,'()&/:#`.
        - Får inte överskrida 80 tecken.
    2. **Ny plats-URI:** Den nya URI som användarna anger för att logga in på platsen. Denna URI uppdateras automatiskt så att den matchar det nya platsnamnet, men du kan ange ett anpassat värde.
        
        - Måste vara unik för alla Tableau Cloud-datacenter.
        - Får bara innehålla bokstäver (`A-Z`, `a-z`), siffror (`0-9`), bindestreck (`-`) eller understreck (`_`).
        - Måste börja och sluta med en bokstav eller siffra.
5. Granska värdena och klicka på Byt namn.

## Ta bort platser

Om du tar bort en plats inaktiveras den omedelbart och schemaläggs för borttagning efter 30 dagar. Under den här perioden är platsen otillgänglig för användare, men du kan återaktivera den när som helst inom 30-dagarsperioden. Innan du slutför borttagningen bör du kontrollera att platsadministratörerna har meddelat innehållsägarna att de ska säkerhetskopiera alla nödvändiga arbetsböcker och datakällor. Borttagning av platser är oåterkallelig efter 30-dagarsperioden och allt publicerat innehåll kommer att tas bort permanent.

**Obs!** Om du tar bort en plats av misstag ska du vänta upp till 24 timmar på att åtgärden slutförs innan du försöker återaktivera platsen.

Följ de här stegen för att ta bort en plats:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Gå till sidan Platser och markera kryssrutan bredvid den plats som du vill ta bort.
3. Klicka på menyn Åtgärder eller ellipsikonen (**...**) och välj Ta bort.
4. Klicka på Ta bort i dialogrutan som visas. Ett meddelande om att platsen är schemalagd för borttagning visas.

När en plats har schemalagts för borttagning har den statusen ”Väntar på borttagning” och tas bort från sidan Platser i Cloud Manager i samband med borttagningen. Hovra över informationsikonen i kolumnen Status för att visa återstående antal dagar innan borttagning.

![](/tableau/current/sv-se/online/sv-se/Img/tcm_sites_delete_info.png)

## Aktivera platser

Molnadministratörer kan aktivera en plats som är schemalagd för borttagning inom 30-dagarsperioden för att förhindra permanent borttagning och säkerställa fortsatt tillgänglighet.

Följ de här stegen för att aktivera en plats:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Gå till sidan Platser och markera kryssrutan bredvid den plats som du vill aktivera.
3. Klicka på menyn Åtgärder eller ellipsikonen (**...**) och välj Aktivera.
4. Klicka på Aktivera i dialogrutan som visas.

När en plats har aktiverats har den statusen ”Aktiv” och är tillgänglig för användarna igen. Aktivering av platsen bevarar alla befintliga arbetsböcker och datakällor utan några ändringar.

### Användaraktivering och platsroller

När en plats aktiveras återställs användarna till de roller som de hade innan platsen schemalades för borttagning. Om det inte finns tillräckligt många tillgängliga licenser, till exempel om andra platser började använda den aktuella platsens licenser under inaktiveringen, läggs användare till tills antalet tillgängliga licenser är uppnått. Eventuella återstående användare är då olicensierade på platsen.

Justera platsrollgränserna mellan platserna för att licensiera de berörda användarna. Mer information finns i [Hantera begränsningar av platsroller](https://help.tableau.com/current/online/sv-se/cloud_manager_site_role_limit.htm).