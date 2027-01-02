---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d70b015e4fb856d0df4c5caffb2bbd11137d4306828f98165139b38b0751f28d
title: Filteracties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49463af648be309d8cb227d2fe00070d544ec101012eb6ebb3d2e946de5351ed
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Filteracties

Filteracties verzenden informatie tussen werkbladen. Doorgaans verzendt een filteractie informatie van een geselecteerde markering naar een ander blad met gerelateerde informatie. Achter de schermen sturen filteracties datawaarden uit de relevante bronvelden als filters naar het doelblad.

Neem bijvoorbeeld een weergave die de verkoopprijzen van huizen laat zien. Wanneer u een specifiek huis selecteert, kunt u via een filterfunctie alle vergelijkbare huizen op basis van verkoopprijs en woonoppervlakte in een andere weergave tonen.

**Bekijk een video om praktijkvoorbeelden van acties te zien. Filteracties worden besproken vanaf 2:20.** De video heeft een verouderde gebruikersinterface en geen downloadbare werkmap, maar de inhoud is nog steeds relevant.

## Een filteractie maken of bewerken

1. Voer een van de volgende handelingen uit:
    
    - Selecteer Werkblad > Acties op een werkblad.
    - Selecteer Dashboard > Acties op een dashboard.
        
        U kunt ook Gebruiken als filter selecteren in het vervolgkeuzemenu van een dashboardblad. In het dialoogvenster Acties staat 'Gegenereerd' in de standaardnamen van acties die op deze manier zijn gemaakt.
        
        ![Een menu met opties voor het gebruiken van een grafiek als filter.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filter_actions1.png)
2. Klik in het dialoogvenster Acties op Actie toevoegen en selecteer Filter. Of selecteer eerst een bestaande actie en daarna Bewerken.
    
    ![Actievenster met opties om acties aan een werkblad toe te voegen, te bewerken of te verwijderen. Het menu Acties toevoegen wordt uitgevouwen en de optie Filter is geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filteraction1.png)
3. Geef een naam op voor de actie.
    
    ![Gedeelte van het dialoogvenster Filteractie toevoegen met de filternaam.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filteraction2.png)
    
    **Tip:** als u van plan bent een actie te starten vanuit een knopinfomenu, gebruik dan een beschrijvende naam zodat gebruikers het doel van de actie begrijpen. Vanuit het menu rechts van het vak Naam kunt u [variabelen invoegen die zijn ontleend aan de waarden van geselecteerde velden](https://help.tableau.com/current/pro/desktop/nl-nl/actions_fieldvalues_names.htm).
4. Selecteer een bronblad of databron. Als u een databron of een dashboard selecteert, kunt u gerelateerde bladen selecteren van waaruit u de actie wilt starten.
    
    ![Gedeelte van het dialoogvenster Filteractie toevoegen met de opties voor Bronbladen gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filteraction3.png)
5. Geef op hoe de actie wordt uitgevoerd:
    
    - Aanwijzen met de muis - de actie wordt uitgevoerd wanneer u markeringen in de weergave aanwijst met de muis.
    - Selecteren - de actie wordt uitgevoerd wanneer u op markeringen in de weergave klikt. Selecteer daarnaast ook Uitsluitend één optie als u wilt voorkomen dat de actie wordt uitgevoerd wanneer er meerdere markeringen zijn geselecteerd.
    - Menu - de actie wordt uitgevoerd wanneer u met de rechtermuisknop (Windows) klikt of Control ingedrukt houdt en klikt (macOS) op een markering in de weergave en vervolgens op een optie in het knopinfomenu klikt.
6. Selecteer een doelblad. Wanneer u een dashboard selecteert, kunt u daarin een of meer bladen selecteren.
    
    ![Sectie Doelbladen van het dialoogvenster Filteractie toevoegen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filteraction5.png)
7. Geef op wat er gebeurt als de selectie in de weergave wordt gewist:
    
    - **Filter handhaven** - gefilterde resultaten worden nog steeds weergegeven in de doelbladen. (In de webauthoringmodus wordt dit Gefilterde waarden behouden genoemd.)
    - **Alle waarden tonen** - wijzigt het filter zodat alle waarden worden opgenomen.
    - **Alle waarden uitsluiten** - wijzigt het filter zodat alle waarden worden uitgesloten. Deze optie is handig als u dashboards ontwikkelt die alleen bepaalde bladen weergeven als er een waarde in een ander blad is geselecteerd.
8. Geef de data op die u in de doelbladen wilt weergeven. U kunt filteren op Alle velden of Geselecteerde velden.
9. Als u Geselecteerde velden kiest, klikt u op een vervolgkeuzemenu in de kolom Bronveld en selecteert u een veld. Selecteer vervolgens een databron en een veld als doel.
    
    ![Een tabel met kolommen voor een bronveld, een doeldatabron en een doelveld. Een lege cel in de tabel wordt gehiglight met de tekst 'Klik om toe te voegen'.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filteraction_web.png)
    
    **Opmerking**: filteracties die afhankelijk zijn van een [gebruikersfunctie](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm), zoals USERNAME(), werken niet omdat [beveiliging op rijniveau](https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters.htm) de toegang tot de data beperkt.

## Inzicht krijgen in beschikbare doelvelden

In het dialoogvenster Filter toevoegen zijn in de vervolgkeuzelijst Doelveld alleen velden van hetzelfde datatype als het bronveld beschikbaar. Als u bijvoorbeeld een tekstveld als bron selecteert, zijn alleen tekstvelden beschikbaar als doelen.

Als u verbonden bent met een relationele databron, kunt bladkoppelingen toevoegen aan andere databronnen, zelfs als de veldnamen niet overeenkomen. Als een bepaalde databron bijvoorbeeld een veld Breedtegraad heeft en een andere databron een veld Breedte heeft, kunt u de velden koppelen met behulp van de vervolgkeuzelijsten in het dialoogvenster Filter toevoegen. Als u een multidimensionale databron gebruikt, moet het doelblad dezelfde databron gebruiken als het bronblad, en moeten de bron- en doelveldnamen overeenkomen. (In Tableau worden multidimensionale databronnen alleen ondersteund in Windows.)