---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a1cf44a850d4386dfb0361e86c75211cb094231b9d379a0ea440604aa6a743e
title: Utforska mätvärden med Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db153bf1d9fb2441983d8b15d521baae216438e7e46d44da84e09878999c8101
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utforska mätvärden med Tableau Pulse

Med Tableau Pulse kan du fatta datadrivna beslut direkt i arbetsflödet eftersom du får insikter om mätvärden som du följer.Om du till exempel regelbundet rapporterar om ett mätvärde, kan Tableau Pulse skicka insikter till dig om viktiga ändringar av dina data.Med Tableau Pulse kan användare som har platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) skapa en mätvärdesdefinition som tillhandahåller metadata för alla relaterade mätvärden.Alla användare kan följa och interagera med mätvärden, som använder kärndefinitionen plus valfria filter för att omfatta data för olika målgrupper och syften.När du följer ett mätvärde levereras insikter om dina data direkt där du arbetar – via e-post eller Slack.

Varje sammanfattning innehåller kontextuella insikter om de mätvärden du följer, och du kan utforska individuella mätvärden för ytterligare insikter.Mer information om AI i Tableau finns i [Generativ AI med Einstein för Tableau](https://help.tableau.com/current/tableau/sv-se/about_tableau_gai.htm).

## Komma igång med Tableau Pulse

1. På startsidan för Tableau Cloud utökar du fönstret till vänster och väljer Pulse.
2. Från Tableau Pulse kan du [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm), om mätvärden inte har skapats ännu.
3. Använd Sök\-fältet eller fliken Bläddra bland mätvärden för att hitta befintliga mätvärden och välj Följ för att börja få insikter om specifika mätvärden.
4. Via menyn Fler åtgärder (…) på ett mätvärdeskort kan du hantera följare, visa detaljer eller visa relaterade mätvärden (mätvärden med samma kärndefinition men med olika filter eller tidskontext).

För en detaljerad förklaring och exempel på hur mätvärdesdefinitioner och mätvärden fungerar, se [Mätvärdesdefinitioner och mätvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Metric).

## Utforska mätvärden i detalj, justera tidsintervall eller använda filter

På sidan Utforska insikter får du en överblick över mätvärdet, inklusive:

- Det aktuella mätvärdet.
- Den procentuella förändringen jämfört med föregående period.
- Filter som används på mätvärdesdefinitionen.
- Insikter om det här mätvärdet.

Välj Filtrera på mätvärdessidan för att ändra tidsperioden som analyseras.Du kan också justera de filtrerade värden som tillämpas på mätvärdet.

Alla användare kan justera filtervärden och följa olika mätvärden baserade på samma definition.När användare följer ett mätvärde bevaras tidsperioden och filtervalen på deras startsida och i sammanfattningar.

På fliken Översikt visas ett linjediagram över mätvärdets resultat, inklusive riktningen som mätvärdet går i.Håll muspekaren över olika punkter i linjediagrammet för att se mätvärdet vid olika tidpunkter.

![På sidan Utforska insikter visas ett linjediagram över Super Store-försäljning.](/tableau/current/sv-se/online/sv-se/Img/pulse_explore_insights.png)

På fliken Uppdelning visas hur olika värden i mätvärdet bidrar till det totala värdet.Och du kan välja efter vilken dimension du vill dela upp mätvärdet.Till exempel visar detta mätvärde Region som standard, men du kan också visa mätvärdet efter Regionchef eller Segment.

![På fliken Uppdelning visas ett stapeldiagram över Super Store-försäljning per region.](/tableau/current/sv-se/online/sv-se/Img/pulse_breakdown.png)

Om det finns ett datakällsmål eller -tröskelvärde i definitionen för ett mätvärde kan du justera diagraminformationen så att mål- eller tröskeldata visas för varje bidragande faktor.Som standard visar diagrammet en jämförelse med data från föregående period.Alternativet för diagraminformation visas inte för mätvärden med manuella mål eller tröskelvärden.

![Alternativ för diagraminformation](/tableau/current/sv-se/online/sv-se/Img/pulse_chart_detail.png)

Tableau Pulse ger dig möjlighet att utforska data genom frågor för varje insikt som funktionen upptäcker för ett mätvärde.När du klickar dig igenom de föreslagna frågorna om dina data visas svaren i lättlästa diagram med insikter om underliggande data.

![Vägledning med frågor och svar samt ett stapeldiagram som visar högsta försäljning per regionchef.](/tableau/current/sv-se/online/sv-se/Img/pulse_q_and_a.png)

Om du inte ser en insikt du letar efter klickar du på knappen Fråga till vänster om de tillgängliga frågorna och skriver sedan in en ny fråga om mätvärdet.Utifrån din fråga söker Tableau Pulse efter och rangordnar semantiska matchningar för insikter som hittas för det mätvärde du undersöker.Sedan visar programmet en fråga för varje hittad insikt.Filterinställningarna och tillgängliga data för mätvärdet påverkar vilka insikter Tableau Pulse kan hitta.

När Tableau Agent i Pulse är aktiverat i Tableau Pulse visas föreslagna frågor på Tableau Pulse-startsidan baserat på mätvärden som grupperats efter datakälla, definition eller tidsintervall.När du väljer en fråga kommer du till en sida med viktiga insikter, relevanta visualiseringar, källhänvisningar och förslag på uppföljningsfrågor som hjälper dig att fördjupa dig.Eftersom Tableau Agent i Pulse drivs av AI i Tableau kan du ställa frågor med dina egna ord för att få svar om data på naturligt språk.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).

## Följa mätvärden

Följ ett mätvärde för att spåra det på Tableau Pulse-startsidan och i sammanfattningar.Information om att följa mätvärden finns i [Följa mätvärden och hantera följare i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_manage_followers.htm).

## Dela mätvärden i Slack

Klistra in länken till ett mätvärde i ett direktmeddelande, en kanal eller en arbetsyta i Slack så vecklas mätvärdet ut och visar en ögonblicksbild av mätvärdet, mätvärdets värde och jämförelse, de viktigaste insikterna och eventuella aviseringar.Klicka på ögonblicksbilden av mätvärdet för att visa mer information om det.I samma ruta som informationen visar fliken Konversationer alla offentliga trådar där mätvärdet har delats i Slack.Om du vill få fler insikter om mätvärdet klickar du på länken för att öppna mätvärdet i Tableau.Du kan också välja menyn Fler åtgärder (⋮) för direktlänkar för att ange ett mål eller tröskelvärde eller för att hantera mätvärdets följare.

**Obs!** För att ett mätvärde ska vecklas ut måste den Slack-arbetsyta som du delar mätvärdet på vara ansluten till din Tableau-plats.

### Så här påverkar användarfilter delade mätvärden

Ögonblicksbilden av mätvärdet som visas i meddelandet du delar speglar mätvärdet så som du ser det.Om det finns användarfilter på data ser andra Slack-användare din filtrerade vy av data.När en annan person öppnar informationsrutan för ett mätvärde genereras ögonblicksbilden av mätvärdet utifrån den personens behörigheter.Om det finns användarfilter, och den personens filter skiljer sig från dina filter, kan ögonblicksbilden av mätvärdet också skilja sig åt.

## Anpassa startsida och sammanfattningar

Anpassa Tableau Pulse-startsidan genom att sortera, gruppera och filtrera mätvärden.Sortera mätvärden efter tidsintervall eller nyligen följda.Gruppera mätvärden som delar en mätvärdesdefinition eller datakälla.Filtrera mätvärden så att bara dina favoriter visas.

1. På startsidan för Tableau Pulse väljer du Sortera efter eller Filtrera efter.
2. Välj hur du vill att mätvärdena ska filtreras eller sorteras, till exempel grupperade efter mätvärdesdefinition.
3. För sorteringsordning väljer du Ange som standardordning om du vill använda detta på Tableau Pulse-startsidan, på Pulse-fliken i Tableau Mobile, i Slack-sammanfattningar och i e-postsammanfattningar.Information om hur du filtrerar mätvärdena som du får i sammanfattningar finns i [Hantera Tableau Pulse-sammanfattningar](#manage-digest).

Du kan även dölja mätvärden från insiktssammanfattningen utan att sluta följa dem.Insiktssammanfattningen visas högst upp på startsidan och i sammanfattningarna.Korten för dolda mätvärden visas fortfarande på Tableau Pulse-startsidan och i sammanfattningarna.

1. Öppna startsidan för Tableau Pulse.
2. Från det mätvärde du vill dölja väljer du alternativet Fler åtgärder (tre lodräta punkter).
3. Välj Uteslut från insiktssammanfattning.

Om du vill visa ett mätvärde igen letar du upp mätvärdet på startsidan för Tableau Pulse och väljer alternativet Fler åtgärder (tre lodräta punkter).Välj sedan Inkludera i insiktssammanfattning.

**Obs!** Insiktssammanfattningen genereras när du följer två eller fler mätvärden.Om insiktssammanfattningen inte genereras följer du fler mätvärden eller visar mätvärden som du följer.

## Hantera Tableau Pulse-sammanfattningar

Du kan välja kanaler där du får Tableau Pulse-sammanfattningar och ange hur ofta du får sammanfattningar.Som standard skickas sammanfattningar varje vecka.Sammanfattningarna inkluderar insikter om viktiga ändringar i data så att du kan hålla dig uppdaterad.

1. Välj din användarikon i det övre högra hörnet i Tableau Pulse och välj sedan Inställningar.
2. Välj hur du vill ta emot sammanfattningar (mejl, Slack och Microsoft Teams).Om administratören har inaktiverat sammanfattningar för en viss kanal kan du inte aktivera den kanalen.
3. Välj hur ofta du vill ta emot sammanfattningar (varje dag, varje vecka eller varje månad).
4. Välj om du vill få alla mätvärden som du följer eller bara favoriter.Den här inställningen påverkar bara de mätvärdeskort som visas i sammanfattningar.Du fortsätter att få aviseringar för alla mätvärden som du följer.
5. Välj Spara.

E-post- och Slack-sammanfattningar skickas till den e-postadress som är kopplad till din Tableau-plats.Teams-sammanfattningar skickas till det Teams-konto som har mappats till Tableau-kontot.Den här mappningen utförs av Teams-administratören när denne konfigurerar Tableau-appen för Microsoft 365.

För att ta emot Tableau Pulse-sammanfattningar i Slack måste administratören först [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/online/sv-se/slack_admin.htm).Du får automatiskt Tableau Pulse-sammandrag i Tableau-appen för Slack.De här sammanfattningarna visas på fliken Meddelanden i Tableau-appen för Slack.Men om du verkligen vill dra nytta av alla möjligheter med Tableau-appen för Slack – som att söka efter visualiseringar, dela visualiseringar och ta emot aviseringar – måste du ansluta Tableau-appen för Slack till Tableau-platsen.Mer information om Tableau-appen för Slack finns i [Ta emot meddelanden, söka och dela med Tableau-appen för Slack](https://help.tableau.com/current/online/sv-se/slack_tableau.htm).

Om du vill ta emot Tableau Pulse-sammanfattningar i Microsoft Teams måste administratören först konfigurera Tableau-appen för Microsoft 365.Dessutom måste du öppna Tableau-appen minst en gång och följa minst ett mätvärde för att få sammanfattningar.De här sammanfattningarna visas på fliken Aktivitet i Tableau-appen för Microsoft Teams.Information om hur du kommer åt Tableau-appen i Teams finns i [Använda Teams-appen](https://help.tableau.com/current/online/sv-se/teams_explore.htm#explore).Information om hur du konfigurerar appen som administratör finns i [Konfigurera Tableau-appen för Microsoft 365](https://help.tableau.com/current/online/sv-se/teams_set_up.htm).

## Felsöka Tableau Pulse

Tableau Pulse är endast tillgängligt på Tableau Cloud.Om det inte visas några AI-genererade insikter i dina Tableau Pulse-sammanfattningar kan det hända att administratören inte har aktiverat de här funktionerna för platsen.Mer information finns i [Konfigurera din plats för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm).

Bekräfta att dina önskade kanaler (mejl, Slack och Microsoft Teams) har konfigurerats för att ta emot Tableau Pulse-sammanfattningar.E-post- och Slack-sammanfattningar skickas till den e-postadress som är kopplad till ditt Tableau-konto.Om du inte får din sammanfattning kontrollerar du e-postadressen som är kopplad till ditt konto.Det kan hända att Tableau Pulse-sammanfattningar som skickas via e-post inte är korrekt formaterade om du använder vissa e-postklienter, som Thunderbird eller äldre versioner av Outlook.

Du kan också kontrollera Tableau Pulse-inställningarna för att bekräfta att sammanfattningarna skickas med önskad frekvens (varje dag, varje vecka eller varje månad) via mejl, Slack och Microsoft Teams.Om Tableau Pulse-sammanfattningen inte var klar i tid kan du se dina mätvärden på Tableau Pulse-startsidan.

Om ett mätvärde du följde inte längre finns i sammanfattningen eller på din Tableau Pulse-startsida, så har mätvärdet raderats.