---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca15f214bed35492a512f034eb6db6140ec8ad737ff10c9a507e01974780ca82
title: Ersätta datakällor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9363578b4d481f26cb380b8b750f7609b833e37aed318899b036040a8dbb7d3
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Ersätta datakällor

**Obs!** Det finns inte stöd för att ersätta en datakälla i Tableau Cloud eller Tableau Server. Åtgärden måste utföras i Tableau Desktop.

Användare kan uppdatera en arbetsbok eller ett blad med en annan datakälla. Att ersätta en datakälla slår inte samman och redigerar inte datakällorna. Det omdirigerar fält som används i arbetsbladet så att de mappas till motsvarande fält i den nya datakällan. Alla fält som användaren skapar i den _ursprungliga_ datakällan kopieras till den nya datakällan. Fält som inte ingår i den ursprungliga datakällan måste kopieras manuellt och klistras in i den _nya_ datakällan innan den gamla ersätts. När du ersätter en datakälla kopieras inte mappstrukturerna över.

De två datakällorna måste inte vara identiska, men skillnader mellan datakällorna påverkar bladen i arbetsboken och fälten i vyn. Alla fält, grupper, uppsättningar och beräknade fält som inte finns i den nya datakällan (eller har ett annat namn) tas bort från rutan Data. Mer information om hur du ersätter fältreferenser för att fixa ogiltiga fält finns i [Redigera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/howto_connect.htm).

### Ersätta en datakälla

Slutför följande steg för att ersätta en datakälla.

1. Öppna en arbetsbok som ansluter till den _ursprungliga_ datakällan.
2. Välj Data > Ny datakälla och anslut sedan till den _nya_ datakällan.
3. På sidan Datakälla drar du en tabell till arbetsytan för att konfigurera datakällan (om detta inte görs automatiskt åt dig).
4. Gå till bladfliken och välj Data > Ersätt datakälla.
    
    **Obs!** Du måste ha minst ett fält i vyn för att göra alternativet Ersätt datakälla tillgängligt.
    
    ![En listrutemeny med alternativ för att hantera datakällor.](/tableau/next/sv-se/pro/desktop/sv-se/Img/connect_basic_replace1.png)
5. I dialogrutan Ersätt datakälla väljer du datakällan Aktuell och datakällan Ersättare.
6. (Valfritt) Under fältet **Aktuell** markerar du kryssrutan för att ersätta enbart det aktuella arbetsbladet.
7. När du är klar klickar du på OK.

Alla arbetsblad, instrumentpaneler och berättelser som använde den _ursprungliga_ datakällan uppdateras så att de använder den _nya_ datakällan. Du kan klicka på Ångra i verktygsfältet för att återställa ändringen och återgå till den ursprungliga datakällan.

**Obs!** Du kan endast ersätta en datakälla med en annan datakälla när båda datakällorna är relationella datakällor eller när båda datakällorna är flerdimensionella datakällor. I Tableau stöds flerdimensionella datakällor enbart för Windows.

### Ersätt datakällan för ett enda blad

Om du vill ersätta datakällan för ett enskilt blad markerar du kryssrutan Ersätt bara aktuellt arbetsblad.

![](/tableau/next/sv-se/pro/desktop/sv-se/Img/replace_datasource.png "Dialogrutan Ersätt datakälla med kryssrutan markerad för att endast ersätta aktuellt arbetsblad")

## Publicerade datakällor

När användare publicerar en datakälla från en arbetsbok ansluter den aktuella arbetsboken i Tableau Desktop automatiskt till den publicerade datakällan och stänger den lokala datakällan. Mer information om publicering av datakällor finns i [Publicera en datakälla](https://help.tableau.com/v0.0/pro/desktop/sv-se/publish_datasources.htm).