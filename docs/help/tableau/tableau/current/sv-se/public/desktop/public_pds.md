---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0bbc158267a574090092ca32cc8dd51a3a9e733c9b0c8ae1f4ac5871c4da1ae
title: Arbeta med publicerade datakällor i Tableau Public
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5bcae15be17d90648ffe92523b126a49cf0c2db8e1b1c7dd1e082450fff4948
description: Det första steget för att skapa en visualisering i Tableau Public är att ansluta till de data som du vill visualisera
products:
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Arbeta med publicerade datakällor i Tableau Public

Det första steget för att skapa en visualisering i Tableau Public är att ansluta till de data som du vill visualisera.Du kan välja att ansluta till en fil, använda en koppling till data i molnet eller ansluta till en publicerad datakälla.Mer information om hur du ansluter till data i Tableau Public finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/public/desktop/sv-se/creator_connect.htm).

Om du ansluter till en fil eller använder en koppling bäddas dataextrakt- och anslutningsinformationen in i visualiseringen. Om du vill använda samma fil som datakälla för flera visualiseringar måste du ladda upp filen separat för varje visualisering. En publicerad datakälla separerar data från visualiseringen så att flera visualiseringar kan ansluta till samma datakälla, och datakällan hanteras som en egen enhet.Om den publicerade datakällan skulle uppdateras innebär det att ändringarna blir tillgängliga för alla anslutna visualiseringar.

## Skapa en visualisering från en publicerad datakälla

Genom att ansluta till en publicerad datakälla är det enkelt att experimentera i Tableau Public.Med en publicerad datakälla behöver du inte bekymra dig om att hitta lämpliga data och få dem i rätt format för användning med Tableau.Publicerade datakällor listas på Tableau Public-webbplatsen och är redo att användas.

**Obs!** Du kan inte ansluta till publicerade datakällor från Tableau Public Desktop Edition.

1. Gå till [Publicerade datakällor](https://public.tableau.com/app/published-data-sources) på Tableau Public-webbplatsen.Se till att använda en dator för att öppna sidan.Du kan inte skapa visualiseringar på en mobil enhet.
2. Läs beskrivningarna av datakällorna för att hitta en som verkar intressant.
3. Välj Skapa visualisering under Åtgärder för en datakälla. Du dirigeras direkt till arbetsytan för Tableau Public-webbredigering, där du kan börja visualisera data.

Du kan även ansluta till en publicerad datakälla när du skapar en visualisering från grunden med webbredigering i Tableau Public.I dialogrutan Anslut till data, som visas när du skapar en visualisering, väljer du I Tableau Public för att bläddra bland publicerade datakällor.

## Skapa en publicerad datakälla

Skapa en publicerad datakälla om du vill återanvända samma datakälla i flera visualiseringar.När du publicerar en datakälla till Tableau Public kan även andra användare skapa visualiseringar baserade på den datakällan.Om du inte ser alternativet för att skapa en publicerad datakälla i din profil har du inte behörighet att skapa en.

1. Välj Skapa > Datakälla i din Tableau Public-profil.
2. Välj den fil eller koppling som ska användas för datakällan i dialogrutan Anslut till data.
3. Dra data till arbetsytan från fliken Datakälla och konfigurera därefter eventuella relationer eller kopplingar.Mer information om hur du konfigurerar en datakälla finns i [Konfigurera datakällor](https://help.tableau.com/current/public/desktop/sv-se/datasource_prepare.htm).
4. När du är klar med att konfigurera dina data väljer du Publicera som …
5. Ange ett namn för datakällan och välj därefter Publicera.
6. Lägg till beskrivningen och taggen för datakällan.För Beskrivning anger du information om vad datakällan innehåller, var data kommer ifrån eller annan information.Beskrivningen hjälper andra användare att avgöra om de ska använda datakällan.För Tagg anger du en enskild tagg för att kategorisera datakällan.

Du skickas vidare till datakällsfliken i din profil.Du kan redigera datakällan via kolumnen Åtgärder.

## Redigera eller ta bort en publicerad datakälla

Datakällorna som du har publicerat listas i din Tableau Public-profil.När du har publicerat en datakälla kan du redigera metadata eller själva datakällan med alternativen i kolumnen Åtgärder.Alla ändringar som du gör i en publicerad datakälla återspeglas i alla visualiseringar som är kopplade till datakällan.Om du tar bort en publicerad datakälla och andra användare har skapat visualiseringar baserade på den datakällan kommer de visualiseringarna att sluta fungera.

1. Välj fliken **Datakällor** i din Tableau Public-profil.
2. Välj menyn Fler åtgärder (⋮) i kolumnen Åtgärder.
3. Välj den åtgärd som ska utföras.Du kan redigera datakällan, byta namn på datakällan, ändra taggen för datakällan, redigera beskrivningen för datakällan och ta bort datakällan.