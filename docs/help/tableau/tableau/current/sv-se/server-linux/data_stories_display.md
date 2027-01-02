---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6b2ae814e3c663e11a673c3dd01ab64319431ffd887b1853609558a832d4552
title: "Konfigurera inställningar för Tableau-databerättelse: Visning"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/data_stories_display.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41d86a52a4006a0f72eb4a9831b82da7df5b02018558d2f71b34bc143753d279
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelse: Visning

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Du kan konfigurera hur texten i din Tableau-databerättelse visas, såsom teckensnittsfärg och teckenstorlek. Du kan också välja huruvida din berättelse använder punktlistor eller stycken.

## Konfigurera hur din berättelse visas

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/server-linux/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Visning i dialogrutan Databerättelse.
4. Välj huruvida du vill att din berättelsestruktur ska vara Punktlistor eller Stycken.
5. Välj din Teckenstorlek.
6. Välj färger för att representera bra och dåliga förändringar (tillgängligt för kontinuerliga berättelser).
7. Välj huruvida du vill använda Dynamisk ordning.
8. Välj huruvida du vill använda en Komprimerad vy.
9. Klicka på Spara.

## Förstå när du ska använda visningsinställningar för din berättelse

För att använda färg måste din berättelse vara kontinuerlig. När du använder färg kan du välja färger från paletten för att representera bra förändringar och dåliga förändringar. För att din berättelse ska förstå huruvida en förändring är bra eller dålig måste du tilldela innebörd till större värden på fliken Egenskaper. Mer information finns i [Konfigurera inställningar för Tableau-databerättelse: Egenskaper](https://help.tableau.com/current/server-linux/sv-se/data_stories_characteristics.htm). När du har konfigurerat hur din skärm ska visas tillämpas stilarna och färgerna i din berättelse baserat på tröskelvärdena för trendlinje- eller segmentanalys.

Om du aktiverar Dynamisk ordning, så ordnas insikterna för mått i en berättelse på ett dynamiskt sätt, från bästa till sämsta medelvärde. Om du redan har en ordning som du vill bibehålla stänger du bara av Dynamisk ordning.

Om du aktiverar Komprimerad vy tas ytterligare utrymme bort från din berättelse. Det är användbart om du inte har så mycket extra utrymme på din instrumentpanel eller när du har flera databerättelseobjekt på en instrumentpanel.