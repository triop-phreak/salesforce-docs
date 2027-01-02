---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e79401c69f86690c8eb7713db3c5fc35b14f973da25c99d35d3766b174213415
title: Tableau Desktop-licentiegebruik
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_desktop_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_desktop_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5568575a0c53d1e93aee26aca469ddb0fc2835a742a3ad588be5bd3bdacf192d
description: Use the Desktop License Usage view to see who used Tableau Desktop licenses and which are idle.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Desktop-licentiegebruik

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders.Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**.Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

In de weergave Tableau Desktop\-licentiegebruik kunnen serverbeheerders gebruiksdata voor Tableau Desktop\-licenties in uw organisatie bekijken.Dit kan u helpen licenties efficiënt te beheren en te bepalen of u meer of minder licenties nodig hebt.Deze weergave kan u helpen de volgende vragen te beantwoorden:

- Wie gebruikt een Tableau Desktop\-licentie in mijn onderneming?
- Zijn er licenties gedeeld of overgedragen?
- Wordt er een licentie gebruikt op een computer waar dat niet het geval zou moeten zijn?
- Maakt een specifieke gebruiker gebruik van zijn/haar licentie?
- Welke soorten licenties worden er in mijn onderneming gebruikt?

**Opmerking:** teneinde data over licenties te verkrijgen, moet elk exemplaar van Tableau Desktop worden geconfigureerd om data te verzenden naar Tableau Server.Deze configuratie kan worden uitgevoerd tijdens de installatie, met behulp van scripts of software van derden om Tableau te installeren en configureren, of na de installatie door het registerbestand of eigenschappenlijstbestand te wijzigen.Zie [Tableau Desktop\-licentierapportage configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) voor meer informatie.  
  
Als u licentiedata wilt bekijken, moet Tableau Desktop\-licentierapportage zijn ingeschakeld in Tableau Server.Zie [Tableau Desktop\-licentierapportage inschakelen en configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm#enable).

Filters

- **Productcodes**.Typ een tekenreeks om het dashboard te filteren op alleen die licenties die de tekenreeks ergens in de productcode bevatten.Als u bijvoorbeeld alleen licenties wilt zien die beginnen met TDTD, typt u TDTD en drukt u op Return om de weergave te filteren.Klik op de X na de tekenreeks om het filter opnieuw in te stellen.
- **Actie**.Gebruik dit filter om te bepalen wat het dashboard weergeeft, op basis van de ondernomen actie.Acties zijn **Activeren**, Gebruik en Terugkeren (deactiveren).Als de actie Gebruik niet is geselecteerd, wordt er niets weergegeven in het bovenste staafdiagram.
- **Afdeling**.Gebruik dit filter om te bepalen voor welke afdelingen het dashboard licenties weergeeft.Het filter wordt gevuld op basis van de waarden voor Afdeling die zijn opgegeven wanneer Tableau Desktop wordt geregistreerd.
- **Tijdsduur in dagen selecteren**.Gebruik deze schuifregelaar om de tijdsduur in dagen op te geven waarvoor het dashboard informatie weergeeft.De standaardwaarde is 183 dagen.

Wanneer u de muisaanwijzer over de filterkaart in de eerste drie filters beweegt, verschijnt er een vervolgkeuzepictogram.Klik op het pictogram om op te geven of de weergave data moet bevatten die overeenkomen met het filter (de standaardinstelling) of data moet uitsluiten die overeenkomen met het filter:

![Een vervolgkeuzemenu met twee opties: Waarden opnemen en Waarden uitsluiten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/filter_include_exclude.png)

## **Wie heeft Tableau de afgelopen <nn> dagen gebruikt?**

Dit gebied van het dashboard toont een staafdiagram van typen Tableau Desktop\-licenties (Oneindig en Termijn) en het aantal gebruikers dat elk licentietype gedurende de opgegeven periode heeft gebruikt.Beweeg de muisaanwijzer over een licentietypesegment om een uitleg van het licentietype te zien.Klik op een segment om de rest van het dashboard alleen op dat licentietype te filteren.Deze actie filtert zowel de tabellen met licenties die zijn gebruikt als de licenties die niet zijn gebruikt.Als u bijvoorbeeld een lijst met termijnlicenties wilt zien die tijdens de periode zijn gebruikt, klikt u op de balk Termijn.De lijsten Gebruikt en Niet gebruikt worden gefilterd om alleen de termijnlicenties weer te geven.

Onder het staafdiagram wordt een tabel met gedetailleerde informatie weergegeven.Voor elke rij in de tabel worden aan de rechterkant actiepictogrammen weergegeven, boven een tijdlijn die laat zien wanneer de actie voor het laatst heeft plaatsgevonden.

Als u een lijst met de onderliggende data wilt zien in een indeling waarin u waarden zoals e-mail of productcode kunt selecteren en kopiëren, klikt u op een rij in de lijst met licenties en klikt u op het pictogram Data weergeven:

![Het pictogram Data weergeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/view_data.png)

De data worden in beknopte vorm weergegeven.Klik op Volledige data om alle data te zien.Vanuit deze weergave kunt u individuele waarden selecteren en kopiëren, of de data downloaden als tekstbestand.

## **Welke licenties zijn in de afgelopen <nn> dagen niet gebruikt**

Dit gebied van het dashboard toont een lijst met licenties die niet zijn gebruikt gedurende de opgegeven periode.Een tijdlijn toont de datum van het laatste gebruik.Als u met de muis een markering voor laatste gebruik aanwijst, krijgt u informatie, waaronder de geregistreerde gebruiker van het exemplaar van Tableau.