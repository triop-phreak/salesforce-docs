---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08097b431ee1d4aaf7c38fa05d30731ac9277deff783441b2c92fd710320976a
title: Arbeta med gruppuppsättningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/group_sets.md
canonical_url: https://help.tableau.com/current/online/sv-se/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 459eaf47143bf4200ac08b99202f4f66d95886179a7fc9f48de5adc9688b600e
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Hoppa till huvudinnehåll](#main-content)

# Arbeta med gruppuppsättningar

Från och med juni 2024 (Tableau 2024.2) kan du skapa en behållare för grupper med hjälp av gruppuppsättningar. En gruppuppsättning kan innehålla en eller flera grupper och används för att tillämpa mer detaljerade regler för innehållsbehörigheter som är beroende av gruppuppsättningen. När du aktiverar funktioner baserat på en gruppuppsättning måste användarna i de grupper som tillhör gruppuppsättningen vara medlemmar i alla grupper för att funktionen ska kunna användas. Detta innebär att gruppuppsättningar använder OCH-logik.

**Fördelar med gruppuppsättningar:**

- Du kan blanda synkroniserade grupper med lokala grupper i behörighetsregler för att få mer dynamisk åtkomstkontroll.
- Använd OCH-logik för grupper i behörighetsregler, då det kan förenkla åtkomstkontrollen i vissa scenarier.

**Obs!**

- Behörighetsregler för gruppuppsättningar utvärderas efter användar- och gruppregler. Mer information om de här reglerna finns i [Utvärdera behörighetsregler](https://help.tableau.com/current/online/sv-se/permission_effective.htm#EvaluatePermRules).
- Gruppuppsättningar kan bara skapas av platsadministratörer.
- Gruppuppsättningar ska inte användas som en grupp för grupper.

## Aktivera gruppuppsättningar

Innan gruppuppsättningar kan användas för behörigheter måste inställningen för gruppuppsättningar vara aktiverad.

1. Logga in på Tableau Cloud som platsadministratör.
2. Gå till sidan Inställningar.
3. I avsnittet Gruppuppsättningar markerar du kryssrutan Tillåt gruppuppsättningar.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/abac_groupset_setting.png)

När du har aktiverat gruppuppsättningar visas sidan Gruppuppsättningar i navigeringsrutan.

## Skapa gruppuppsättningar

Om du vill skapa en gruppuppsättning går du till sidan Gruppuppsättningar och skapar en gruppuppsättning på samma sätt som du skapar en grupp.

1. Logga in på Tableau Cloud som platsadministratör.
2. Gå till sidan Gruppuppsättningar och klicka på knappen Nya gruppuppsättningar.
3. Skriv ett namn på gruppuppsättningen och klicka på Skapa.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/abac_groupset_create.png)
4. I tabellen Gruppuppsättningar klickar du på namnet på den gruppuppsättning du just skapade och klickar sedan på knappen Lägg till grupper.
5. I listan med tillgängliga grupper väljer du de grupper du vill lägga till i gruppuppsättningen och klickar på knappen Lägg till.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/abac_groupset_add_groups.png)

## Ange behörigheter för gruppuppsättningar

Om du vill använda gruppuppsättningar måste du, som platsadministratör, projektledare eller innehållsägare, lägga till eller redigera behörigheterna för innehållet.

Anta till exempel att du är ägare till arbetsboken ”Batters”. Om du vill använda behörigheter utifrån gruppuppsättningen gör du så här:

1. Gå till arbetsboken och välj Behörigheter på åtgärdsmenyn.
2. Klicka på knappen Lägg till regel för grupp/användare i dialogrutan Behörigheter och gör följande:
    1. I textrutan skriver du gruppuppsättningens namn, till exempel ”Alla entreprenörer”.
    2. Välj önskade funktioner i mallen.
    3. Klicka på Spara.
        
        ![](/tableau/current/sv-se/online/sv-se/Img/abac_groupset_permissions.png)

När behörigheter tillämpas med gruppuppsättningsmodellen skapar du behörigheter som påverkar de användare som har medlemskap i _alla_ grupper i gruppuppsättningen.

Du kan till exempel begränsa åtkomsten till olika arbetsboksvyer baserat på en användares regionala tillhörighet. Anta att du har användare som är entreprenörer, entreprenörschefer, heltidsanställda medarbetare och heltidsanställda chefer och som har åtkomst till de här arbetsboksvyerna.

Grupper som har standardbehörighet att visa arbetsboken: Alla, Nord, Syd, Öst, Väst, Heltid och Chefer.

- För detaljerad vy för region Nord:
    
    - Behörigheterna baseras på gruppuppsättningen: region Nord
    - Grupper i gruppuppsättningen: Heltid, Nord
    
    Resultat: Endast heltidsanställda medarbetare och heltidsanställda chefer i norr kan se data i den detaljerade vyn för region Nord.
- För detaljerad vy för region Alla:
    
    - Gruppuppsättningen kallas Chefer
    - Grupper i gruppuppsättningen: Alla, Chefer
    
    Resultat: Endast entreprenörschefer och heltidsanställda chefer kan se data i den detaljerade vyn för region Alla.

Mer information om behörigheter finns i [Konfigurera projekt, grupper, gruppuppsättningar och behörigheter för hanterad självbetjäning](https://help.tableau.com/current/online/sv-se/projects_data_gov.htm)