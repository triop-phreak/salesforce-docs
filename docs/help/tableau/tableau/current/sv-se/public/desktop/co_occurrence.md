---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2dead4b7a0c0c4bfb78e43db4b3df568abaa506f9db1bfcb508a8f5d28e8007
title: Skapa en visualisering som visar samtidighet med en parameter och en uppsättning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/co_occurrence.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/co_occurrence.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fff00908fdd5d4571b90332d43be7c43240c955972a6f92d5a480aaa2066629
description: Create a co-occurrence visualization with a parameter and a set for market basket analysis.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en visualisering som visar samtidighet med en parameter och en uppsättning

Du kan skapa visualiseringar som visar samtidighet i Tableau. Med en visualisering som visar samtidighet kan användarna välja ett fältvärde och sedan se vilka andra fältvärden det förekommer samtidigt med, och hur ofta. En praktisk tillämpning av en sådan analys är en varukorgsanalys, som kan användas för att upptäcka och förstå kunders köpbeteende. En varukorgsanalys kan användas för att svara på frågor som dessa:

- Hur många personer köpte både produkt A och produkt B?
- Vilka andra produkter köper personer som köpt produkt A i allmänhet?
- Vilka andra kurser anmäler sig studenter som anmält sig till kurs A ofta till?

Följ stegen i den här artikeln för att skapa en visualisering som visar samtidighet (i det här fallet en vy över en varukorgsanalys) med hjälp av en parameter, beräknade fält och en uppsättning. På hög nivå används de här stegen:

1. Skapa en parameter som du använder för att dynamiskt ändra vyn baserat på den artikel du väljer.
2. Skapa beräknade fält som du använder för att returnera vilka artiklar som också beställs när en viss artikel beställs.
3. Skapa en uppsättning för att avgöra om en beställning har den artikel som valdes i parameterkontrollen.
4. Bygg vyn för att visa vilka artiklar som också ingår i en beställning med den valda artikeln.

I det här scenariot används datakällan Urval - Superstore som ingår i Tableau Desktop. Detaljerna behandlas i följande avsnitt.

## Skapa en parameter

Följ dessa steg för att skapa en parameter och sedan visa en parameterkontroll som användare kan använda för att välja ett värde för en underkategori.

1. Anslut till datakällan Urval - Superstore.
2. Högerklicka (kontrollklicka på Mac) i rutan Data och välj Skapa > Parameter.
3. Gör följande i dialogrutan Skapa parameter:
    
    1. Ge parametern namnet Beställning innehåller.
    2. Under Datatyp väljer du Sträng.
    3. Under Tillåtna värden väljer du Lista.
    4. I avsnittet Lista med värden klickar du på Lägg till från fält > Underkategori.
    5. Klicka på OK.
4. Högerklicka på parametern Beställning innehåller i rutan Data och välj Visa parameterkontroll.

## Skapa beräknade fält

Följ dessa steg för att skapa de beräknade fält som du kommer att använda för att visa vilka artiklar som också beställs när den artikel som användaren valt (via parameterkontrollen) beställs.

1. Skapa ett beräknat fält för att identifiera produkter som beställningen också innehåller (utöver den som användaren väljer).
    
    Välj Analys > Skapa beräknat fält för att öppna beräkningsredigeraren. Ge det beräknade fältet namnet Då innehåller beställning även och skriv eller klistra in följande i formelområdet:
    
    `IF [Sub-Category] <> [Order Contains] THEN [Sub-Category] END`
    
    Du kan behöva ersätta `&lt;&gt;` med `<>` efter att du klistrat in.
2. Skapa ett annat beräknat fält för att identifiera matchande produkter.
    
    Ge det fältet namnet Produktmatchningar och skriv eller klistra in följande i formelområdet:
    
    `IF [Sub-Category] = [Order Contains] THEN 1 END`

## Skapa en uppsättning

1. Skapa nu en uppsättning för att avgöra om en beställning har den artikel som valdes i parameterkontrollen.
2. Håll markören över dimensionen Order-ID i rutan Data, klicka på nedåtpilen till höger i fältet och välj Skapa \> Uppsättning.
    
    ![En listrutemeny som visar alternativet att skapa en uppsättning.](/tableau/current/sv-se/public/desktop/sv-se/Img/cooccurrence_create_set.png)
3. I dialogrutan Skapa uppsättning skriver du Beställning har vald produkt i textrutan Namn.
4. Gå till fliken Villkor, välj Efter fältoch gör följande val och inmatningar i listrutorna för att bygga villkoret:
    
    1. Välj Produktmatchningar i den första listrutan.
    2. Välj Summa i den andra listrutan.
    3. Välj \>= i nästa listruta.
    4. Skriv 1i den sista textrutan.
    5. Klicka på OK.
5. Klicka på OK.

## Bygga vyn

Bygg slutligen vyn för att visa vilka artiklar som också finns i en beställning med den valda artikeln.

1. Dra Då innehåller beställning även till kolumner.
2. Dra order-ID till rader.
    
    Klicka på Lägg till alla medlemmari varningsdialogrutan.
3. Klicka på fältet Order-ID på Rader och välj Mätvärde > Antal (distinkt) för att ändra aggregeringen.
4. Högerklicka (kontrollklicka på en Mac) på fältet Null på x-axeln och välj Exkludera.
5. Dra uppsättningen Beställning har vald produkt till hyllan Filter.
6. Tryck på Ctrl+W för att byta fält på rader och kolumner.

Du (eller dina användare) kan nu använda parameterkontrollen Beställning innehåller för att välja en artikel i en beställning och sedan se ett stapeldiagram som visar vilka andra artiklar som också ingår i beställningen med den valda artikeln.

![Ett stapeldiagram som visar det distinkta antalet order-ID:n för artiklar som pärmar, stolar och bord.](/tableau/current/sv-se/public/desktop/sv-se/Img/cooccurrence_result.png)