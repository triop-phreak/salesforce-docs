---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9fb56c36216b61118c13ddb10d21dab2aee6860e3b944f19c6fb5dc87c6ae73
title: Prullenbak
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 652c94892c8843bf93655e1227a7bf178acd48b27178d1c1788d26210f304227
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prullenbak

Met de Prullenbak kunnen sitebeheerders, serverbeheerders en auteurs met de siterol Explorer (kan publiceren) of Creator eerder verwijderde projecten, werkmappen, databronnen en flows herstellen.

U kunt de Prullenbak openen via de startpagina van uw Tableau-site. Vouw het zijvenster uit en selecteer vervolgens Prullenbak. Als u de Prullenbak niet ziet, moet de functie door de beheerder worden ingeschakeld.

## Welke inhoud wordt bewaard in de Prullenbak?

Wanneer de Prullenbak is ingeschakeld, worden de volgende inhoudstypen na verwijdering tijdelijk naar de Prullenbak verplaatst:

- Werkmappen (inclusief revisiegeschiedenis, weergaven, ingesloten referenties, ingesloten databronnen en extracten)
- Databronnen (inclusief extracten en ingesloten referenties)
- Projecten (inclusief daarin opgenomen werkmappen en databronnen)
- Tableau Prep-flows (Opmerking: Concepten van Tableau Prep-flows worden nog steeds permanent verwijderd en gaan niet naar de Prullenbak)

Wanneer u echter werkmappen, databronnen en projecten verwijdert en herstelt, gaan sommige elementen van de oorspronkelijke inhoud verloren, waaronder:

- Aangepaste weergaven
- Abonnementen
- Datagestuurde meldingen
- Machtigingen
- Geaggregeerde statistieken over het verwijderde item (weergave- en gebruikstellers)
- Tags
- Informatie over favorieten (als het item als favoriet is gemarkeerd)
- Opmerkingen
- Flowschema's
- Extractvernieuwingsschema's

> [!TIP]
> 
> als u iets niet in de Prullenbak ziet staan maar wel in de Prullenbak verwacht, controleer dan of u het juiste Inhoudstype hebt geselecteerd.

### Inhoud: opmerkingen en best practices

- Wanneer ondersteunde inhoudstypen worden verwijderd, behouden deze hun oorspronkelijke naam. De herstelactie mislukt als het project waarnaar u herstelt al een item met dezelfde naam heeft. U kunt dit probleem oplossen door de inhoud te herstellen naar een ander project, de net herstelde inhoud een andere naam te geven en de inhoud vervolgens te verplaatsen naar de gewenste locatie.
- Werkmappen en databronnen die in de Prullenbak worden bewaard, nemen nog steeds ruimte in op een site. Als een werkmap of databron een extract gebruikt, wordt de grootte van dat extract nog steeds meegerekend in de quota van de site.
- Wanneer ondersteunde inhoudstypen worden verwijderd, verandert de eigenaar hiervan niet. Gebruikers die oorspronkelijk de eigenaar waren van de content, worden nog steeds beschouwd als de eigenaar.
- Bij het herstellen krijgen herstelde items de standaardmachtigingen die zijn ingesteld voor de container waarnaar u herstelt. Bij het herstellen van kritieke inhoud moet de gebruiker controleren of de benodigde machtigingen zijn ingesteld. Met de herstelbewerking worden de oorspronkelijke inhoudsmachtigingen niet hersteld.
- Gebruikers kunnen verwijderde inhoud in de prullenbak zien, ook als ze geen beheerder zijn of niet de eigenaar van de inhoud zijn.

### Projecten: opmerkingen en best practices

Projecten kunnen verschillende soorten inhoud of geneste projecten bevatten. Houd rekening met het volgende met betrekking tot projecten wanneer de Prullenbak is ingeschakeld.

**Opmerking**: De Prullenbak respecteert de hiërarchie voor geneste projecten bij de oorspronkelijke verwijderingsactie en bij het herstellen van inhoud. U kunt bijvoorbeeld een hele projectvertakking uit het hoofdproject verwijderen om de hoofdmap en alle geneste projecten naar de Prullenbak te sturen. U kunt ook een hele projectvertakking uit de Prullenbak herstellen als u het hoofdproject herstelt (en alle geneste projecten zich nog in de Prullenbak bevinden). Wanneer u inhoud uit de Prullenbak verwijdert, wordt de hiërarchie echter niet gerespecteerd. Om alle projecten van een oorspronkelijke projecttak uit de Prullenbak te verwijderen, moet u elk project afzonderlijk verwijderen.

**Voorbeeldproject**: Project A omvat twee werkmappen (A en B), een databron en een flow.

- Wanneer een project voor het eerst wordt verwijderd en naar de Prullenbak wordt gestuurd, wordt alle inhoud van dat project die compatibel is met de Prullenbak afzonderlijk opgeslagen. Voor Project A ziet u een project, Werkmap A, Werkmap B en een databron in de Prullenbak. Andere soorten inhoud, zoals flows, worden direct verwijderd en kunnen niet worden hersteld.
- Alle compatibele inhoud van een project kan afzonderlijk worden hersteld of verwijderd. U kunt bijvoorbeeld Werkmap A permanent uit Project A verwijderen, zodat alleen een project, Werkmap B en de databron in de Prullenbak achterblijven.
- Als u een project herstelt, wordt ook alle compatibele inhoud hersteld die zich op dat moment nog in de Prullenbak bevindt. Voor Project A geldt dat als u Werkmap A al hebt verwijderd en vervolgens Project A herstelt, het project alleen wordt hersteld met Werkmap B en een databron.
- Als u een project uit de Prullenbak verwijdert, wordt alleen het project verwijderd. Als u bijvoorbeeld Project A uit de Prullenbak verwijdert, blijven Werkmap B en de databron in de Prullenbak staan totdat ze afzonderlijk worden verwijderd, hersteld of totdat de opslagduur is verstreken.

**Voorbeeldproject**: Project A omvat werkmappen A, werkmap B, een databron en een genest project B dat werkmap C bevat.

- Als een verwijderd project geneste projecten bevat, worden alle geneste projecten die op dat moment nog in de Prullenbak zijn opgeslagen, hersteld als het project op het hoogste niveau wordt hersteld. Als u bijvoorbeeld het hoofdproject A herstelt, worden het Project A op het hoogste niveau, Werkmap B, een databron, Project B en Werkmap C hersteld naar de geselecteerde herstellocatie.
- Geneste projecten in de Prullenbak kunnen onafhankelijk van het bijbehorende project op het hoogste niveau worden hersteld. Als een genest project onafhankelijk wordt hersteld en het project op het hoogste niveau later wordt hersteld, wordt het project op het hoogste niveau hersteld zonder inhoud van het geneste project. Als u bijvoorbeeld Project B onafhankelijk herstelt en later Project A herstelt, wordt Project A hersteld met het project op het hoogste niveau, Werkmap B, en de databron. Het herstelde Project B is dan niet langer genest in Project A.

**Voorbeeldproject**: Project 1 (P1) is een projectvertakking die vier geneste projecten bevat (P2-P3-P4-P5).

**Scenario**: u verwijdert in eerste instantie P1 en verplaats de hele vertakking (het rootproject P1 en de geneste projecten P2-P3-P4-P5) naar de Prullenbak.

- Vanuit de Prullenbak kunt u elk afzonderlijk project uit de oorspronkelijke hiërarchie (P1-P2-P3-P4-P5) verwijderen.
- Als u geneste projecten uit de Prullenbak verwijdert, wordt de oorspronkelijke projecthiërarchie verstoord.
    
    - Als u P3 verwijdert, blijven P1, P2, P4 en P5 in de Prullenbak staan, maar P4 is dan niet langer verbonden met P2. De oorspronkelijke enkelvoudige projectvertakking is nu opgesplitst in twee vertakkingen: P1-P2 en P4-P5.
    - Als u P3 verwijdert en vervolgens P1 herstelt, wordt met de actie Herstellen ook P2 hersteld, maar blijven P4 en P5 in de Prullenbak staan.
    - Als P3 is verwijderd en u herstelt P4, wordt met de actie Herstellen P5 ook hersteld, omdat P4 nu wordt beschouwd als de root voor P5.
    - U kunt elk van de oorspronkelijk geneste projecten afzonderlijk herstellen.
- U kunt niet een hele projecthiërarchie uit de Prullenbak verwijderen. U moet elk project afzonderlijk verwijderen.

## Inhoud uit de Prullenbak herstellen

U kunt inhoud uit de Prullenbak herstellen naar een project binnen de opslagtermijn die door de beheerder is geconfigureerd.

1. Vouw het zijvenster op de startpagina uit en selecteer vervolgens Prullenbak.
2. Selecteer Werkmappen, Projecten, Databronnen of Flows onder Inhoudstype.
3. Selecteer het menu Meer acties voor de inhoud die u wilt herstellen en selecteer vervolgens Herstellen.
4. Selecteer een project als de herstellocatie.
5. Selecteer Herstellen.

## Inhoud uit de Prullenbak verwijderen

U kunt inhoud permanent uit de Prullenbak verwijderen voordat de door de beheerder ingestelde opslagtermijn is verstreken. _Deze actie kan niet ongedaan worden gemaakt._

1. Vouw het zijvenster op de startpagina uit en selecteer vervolgens Prullenbak.
2. Selecteer Werkmappen, Projecten, Databronnen of Flows onder Inhoudstype.
3. Selecteer het menu Meer acties voor de inhoud die u permanent wilt verwijderen en selecteer vervolgens Verwijderen.
4. Selecteer Verwijderen.

## De Prullenbak inschakelen

Site- of serverbeheerders kunnen de Prullenbak voor een Tableau-site inschakelen in de site-instellingen. Zie [Referentie site-instellingen](https://help.tableau.com/current/server-linux/nl-nl/sites_add.htm) voor meer details.

1. In omgevingen met meerdere sites selecteert u de site en gaat u naar Instellingen.
2. Scrol op het tabblad Algemeen naar het gedeelte Prullenbak.
3. Schakel het selectievakje Prullenbak toestaan voor deze site in.
4. Selecteer het aantal dagen dat de inhoud in de Prullenbak wordt opgeslagen. U kunt kiezen uit 1, 7 of 30 dagen.
    
    > [!IMPORTANT]
    > 
    > **Belangrijk**: inhoud wordt permanent verwijderd nadat het geselecteerde aantal dagen is verstreken.
5. Selecteer Opslaan.

## De Prullenbak uitschakelen

> [!WARNING]
> 
> **Waarschuwing**: als een beheerder de Prullenbak uitschakelt, wordt alle inhoud die in de Prullenbak is opgeslagen, permanent verwijderd.

Site- of serverbeheerders kunnen de Prullenbak voor een Tableau site uitschakelen in de site-instellingen. Zie [Referentie site-instellingen](https://help.tableau.com/current/server-linux/nl-nl/sites_add.htm) voor meer details.

1. In omgevingen met meerdere sites selecteert u de site en gaat u naar Instellingen.
2. Scrol op het tabblad Algemeen naar het gedeelte Prullenbak.
3. Schakel het selectievakje Prullenbak toestaan voor deze site uit.
4. Selecteer Opslaan.

## Contact opnemen met de beheerder

De Prullenbak kan alleen worden ingeschakeld en geconfigureerd door een Tableau-sitebeheerder of een Tableau-serverbeheerder. U kunt de contactgegevens van de beheerder bekijken door op de startpagina eerst het pictogram Help-menu tonen en daarna Contact opnemen met Tableau-beheerder te selecteren.