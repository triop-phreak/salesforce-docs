---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce3cd07d7bd477f500f69226243808f4c633d18c52d2635d3eaf622bf9dff237
title: Een menu voor bladselectie maken voor een dashboard
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 384f1b590b1de4d1771587f9d83a03da99059f48df9fcf30250ea6a5c067a8bc
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een menu voor bladselectie maken voor een dashboard

Door een combinatie van een parameter en een berekend veld te gebruiken, kunt u een vervolgkeuzemenu maken waarmee gebruikers een individuele weergave kunnen selecteren die automatisch wordt uitgevouwen om een dashboard te vullen.

**Tip:** Als u bladen wilt weergeven met afzonderlijke knoppen in plaats van één enkel menu, gebruikt u in plaats daarvan [Knoppen weergeven/verbergen](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_create.htm#Show). Dit is een veel eenvoudigere aanpak, hoewel elke knop een afzonderlijk object zal onthullen. Om een dashboard te verlaten en een heel ander blad te openen, gebruikt u [Navigatieobjecten](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_create.htm#Add).

![Selecteer een vervolgkeuzemenu in het menu Weergave met de opties Alles, Kaart, Staafdiagram en Lijndiagram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CreatingSheetSelector_Main.png)

1. Klik op een afzonderlijk werkblad met de rechtermuisknop op een leeg gebied van het deelvenster Data aan de linkerkant en selecteer **Parameter maken**.
    
    ![Maak een parameter op een werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sheet_selector_parameter.png)
2. In het dialoogvenster Parameter maken, doet u het volgende:
    
    - Voer een naam in die boven het menu verschijnt, bijvoorbeeld **Een weergave selecteren**.
    - Selecteer voor Datatype de optie **Tekenreeks**.
    - Voor Toegestane waarden selecteert u Lijst.
    - Onder Lijst met waarden typt u **Alles** voor de eerste waarde en voegt u vervolgens waarden toe met de naam van elke weergave in het dashboard.
        
        ![Het dialoogvenster Parameter bewerken met het veld Naam.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CreatingSheetSelector_Parameter.png)
3. Klik op **OK**.
4. Klik op een willekeurig blad met de rechtermuisknop op een leeg gebied van het deelvenster Data aan de linkerkant en selecteer **Berekend veld maken**.
5. Geef de berekening een beschrijvende naam, zoals Weergaveblad. Voer in het formuletekstvak de naam in van de parameter die u hierboven hebt gemaakt. Klik vervolgens op OK.
    
    ![Een dialoogvenster om de geldigheid van een berekening te bevestigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CreatingSheetSelector_CalcParameter.png)
6. Open een blad dat u aan uw dashboard wilt toevoegen en sleep de nieuwe berekening naar de container Filters. Doe vervolgens het volgende in het dialoogvenster Filter:
    
    - Selecteer **Aangepaste waardelijst**.
    - Typ **Alles** in het tekstvak en klik op de knop **Item toevoegen**.
    - Typ de naam van de huidige weergave (zoals 'Kaart') in het tekstvak en klik op de knop **Item toevoegen**.
    
    Zodra u klaar bent, klikt u op OK.
    
    ![Het dialoogvenster Filter met het pictogram Item toevoegen om een aangepaste waardelijst te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CreatingSheetSelector_FilterBarChart.png)
7. Herhaal stap 6 voor elk blad dat u aan uw dashboard wilt toevoegen.
8. Selecteer **Dashboard** > **Nieuw dashboard**.
9. Van de sectie Objecten linksonder sleept u een indelingscontainer die **Verticaal** of Horizontaal is naar het dashboard.
    
    ![Sleep objecten naar een dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sheet_selector_layout_container.png)
10. Sleep nu elk blad naar de indelingscontainer, geïdentificeerd door de donkerblauwe contour.
    
    ![Sleep een werkblad naar het dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sheet_selector_layout_container_addto.png)
11. Om de bladselector weer te geven, kiest u in het vervolgkeuzemenu bovenaan een weergave Parameters > \[nieuwe parameternaam\].
    
    ![Pas een parameter toe op een dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sheet_selector_parameter_apply.png)
12. Om ervoor te zorgen dat de geselecteerde weergaven het dashboard vullen, doet u het volgende:
    
    - Zorg ervoor dat in het vervolgkeuzemenu bovenaan elke weergave Breedte passend maken _niet_ is geselecteerd.
    - Klik met de rechtermuisknop op het titelgebied van elke weergave in het dashboard en selecteer Titel verbergen.

Uw bladselector is klaar voor gebruik! Zie [Parameters gebruiken om weergaven interactiever te maken](https://help.tableau.com/current/public/desktop/nl-nl/changing-views-using-parameters.htm) voor soortgelijke voorbeelden.