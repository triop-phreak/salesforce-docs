---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16d58f781d529af5aa3d1c7500ca6b9a065af6067f00742dfea307a6eabcf9d8
title: Dashboard voor achtergrondprocescomponenten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 862ef410eae773de6b8eaacc59658be60bf42bcd29d8e8d156237df6eb07bf65
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dashboard voor achtergrondprocescomponenten

De weergave **Dashboard voor achtergrondprocescomponenten** geeft een overzicht weer van alle achtergrondopdrachten. Met deze weergave kunt u meer informatie vinden over het volgende:

- De tijd die nodig is om opdrachten uit te voeren.
- Wanneer Backgrounder druk of overbelast is.
- Opdrachten die zijn voltooid, mislukt of geannuleerd.

Opmerking: deze weergave omvat geen flowuitvoeringsopdrachten.

> [!IMPORTANT]
> 
> In eerdere versies van Tableau Server werden beheerweergaven allemaal in dezelfde werkmap weergegeven, op aparte tabbladen. De twee nieuwe beheerweergaven worden echter weergegeven als aparte werkmappen en maken geen deel uit van de bestaande werkmap voor de beheerweergave. U kunt naar de nieuwe beheerweergaven navigeren vanaf de pagina Server of Sitestatus:  
> ![De pagina Sitestatus van Tableau Cloud met een lijst met opties voor de sitestatus, waaronder een achtergronddashboard, statistieken voor ongebruikte inhoud en op inloggen gebaseerd licentiegebruik.](/tableau/current/nl-nl/server-linux/nl-nl/Img/new-admin-views-nav.png)

## Samenvatting en filters

![Het dashboard bevat een tijdreekslijndiagram van de duur van elke achtergrondtaak gedurende de afgelopen 31 dagen, aangevuld met een tweede grafiek met een histogram van de totale taakuitvoeringstijden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard.png)

**A** - Bovenaan ziet u een samenvattende grafiek waarin u het aantal geslaagde, mislukte of geannuleerde opdrachten kunt bekijken. U kunt op de secties van het staafdiagram klikken om de informatie op opdrachtstatus te filteren. Dit filter wordt op de gehele weergave toegepast en de weergegeven informatie omvat alleen opdrachten met de opdrachtstatus die u hebt geselecteerd.

**B** - Extra filteropties vindt u door op het filterpictogram te klikken. Er wordt een filtervenster weergegeven waarin u kunt filteren op **Taaktype**, **Opdracht uitgevoerd om**, **Site**, **Project**, **Eigenaar van inhoud**, **Planning** en **Backgrounder-ID**. De Backgrounder-ID is uniek voor een Backgrounder-proces. U kunt deze gebruiken om informatie te bekijken over het werk dat door elk Backgrounder-proces is gedaan. Wanneer u een of meer van deze filters selecteert, worden deze op de gehele weergave toegepast.

![Dialoogvenster Dashboardfilters.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-filters.png)

## Details

Het Dashboard voor achtergrondprocescomponenten heeft vier secties die elk verschillende informatie over jobs tonen. Elk van deze secties heeft meer filters in het vervolgkeuzemenu die u op die specifieke sectie kunt toepassen.

1. **De sectie linksboven** geeft u informatie over de opdrachten met de geselecteerde opdrachtstatus of eventuele filters die u hebt geselecteerd met behulp van het deelvenster Filter. Als er geen selectie wordt gemaakt, worden alle opdrachten opgenomen.
    
    De weergegeven informatie varieert ook afhankelijk van de selectie die u maakt met behulp van de vervolgkeuzelijst:
    
    1. **Totale looptijd**: dit toont u de totale looptijd voor alle opdrachten met de geselecteerde opdrachtstatus en eventuele andere filters die u hebt geselecteerd.
        
        Als u bijvoorbeeld Opdrachtstatus: Mislukt en Taaktype: Abonnementen hebt geselecteerd, toont het diagram alle abonnementsopdrachten die zijn mislukt.
    2. **Aantal opdrachten**: dit toont u het aantal opdrachten dat is uitgevoerd voor de geselecteerde opdrachtstatus en eventuele andere geselecteerde filters.
    3. **Maximale vertraging**: hier ziet u hoe lang de opdrachten in de wachtrij hebben gestaan voordat ze werden uitgevoerd.
    
    ![Een lijndiagram dat de maximale vertraging van taken in de loop van de tijd weergeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **De sectie rechtsboven** geeft u informatie over hoe druk of overbelast de Backgrounder is op een bepaalde dag en tijd. De weergegeven informatie is echter afhankelijk van de filterselecties die u hebt gemaakt voor de opdrachtstatus en andere opties in het deelvenster Filter.
    
    ![Een heatmap die visueel weergeeft hoeveel tijd elke taak gedurende de week in beslag neemt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Als u op het informatiepictogram rechtsboven in deze sectie klikt, wordt er een kleurlegenda weergegeven.
    
    - De variaties in het blauw geven het aantal lopende opdrachten in die periode aan. Hoe donkerder het blauw, hoe meer opdrachten er actief zijn.
    - De variaties in het oranje geven de wachtrijtijden aan. Hoe donkerder het oranje, hoe langer de wachtrijtijd.
    - Met behulp van deze beide statistieken kunt u vaststellen wanneer de backgrounder druk is (donkerblauw) of overbelast is (donkeroranje).
    
    ![Een kleurenkaart met twee variabelen die de correlatie tussen wachtrijtijden en actieve achtergrondtaken illustreert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **De sectie linksonder** geeft u informatie over de looptijd van opdrachten met de geselecteerde status of eventuele andere filters die u hebt geselecteerd met behulp van het deelvenster Filter. Als er geen selectie wordt gemaakt, worden alle opdrachten opgenomen. Selecteer markeringen in de bovenste secties om deze sectie in te laten vullen met details voor de geselecteerde inhoud.
    
    ![Staafdiagram met de totale uitvoeringstijd voor elke taak, per titel.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    De vervolgkeuzelijsten bieden u meer opties en de weergegeven informatie verandert dienovereenkomstig:
    
    - Wanneer **Titel** is geselecteerd, wordt de looptijdinformatie weergegeven voor elke afzonderlijke opdracht.
    - Wanneer **Project** is geselecteerd, wordt de totale looptijd weergegeven voor elk project.
    - Wanneer **Opdrachtcreator** is geselecteerd, wordt de totale looptijd weergegeven voor opdrachten die door een specifieke gebruiker zijn gemaakt.
    - Wanneer **Site** is geselecteerd, wordt de totale looptijd weergegeven voor opdrachten op die specifieke site.
    - Wanneer **Planning** is geselecteerd, wordt de totale looptijd weergegeven voor opdrachten met die specifieke planning.
4. In **de sectie rechtsonder** ziet u hoelang het duurde voordat elke opdracht werd uitgevoerd.
    
    ![Een boxplot waarin de verdeling van de taakduur per taak wordt weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin-view-backgrounder-dashboard-botton-right-section.png)