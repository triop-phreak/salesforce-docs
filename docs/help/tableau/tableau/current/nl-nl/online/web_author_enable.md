---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea88cc622425c22d20264d8ae48619f0a3710cd69a68a2655d4f443754036ed4
title: Webauthoringtoegang van een site instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/nl-nl/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c903ad761b8d39126725eb38ee402452ec5a02a229ab9961199e142d56792a6
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De webauthoringtoegang en -functies van een site instellen

Tableau Server-beheerders kunnen op siteniveau aangeven of gebruikers gepubliceerde weergaven in de webomgeving mogen bewerken en andere webauthoringfunctionaliteit mogen configureren.

Standaard is de webauthoringfunctionaliteit ingeschakeld voor alle sites. Gebruikers met de mogelijkheid Webbewerking kunnen werkmappen rechtstreeks op de server maken en bewerken. Schakel webauthoring uit als u wilt dat gebruikers gepubliceerde werkmappen kunnen bekijken en ermee kunnen werken, maar geen wijzigingen in de kerninformatie kunnen aanbrengen.

De onderstaande stappen beschrijven hoe u webauthoring en andere bijbehorende functionaliteit voor een hele site instelt. U kunt projecten, groepen en machtigingen gebruiken voor meer granulaire controle over welke gebruikers webbewerking kunnen gebruiken. Zie [Toegang tot inhoud via webbewerking, opslaan en downloaden instellen](https://help.tableau.com/current/server/nl-nl/web_author_who.htm).

Zie [Flows op het web maken en hiermee werken](https://help.tableau.com/current/server/nl-nl/web_author_flows.htm) voor informatie over het inschakelen van bewerkingen van flows op het web.

## Webauthoring voor een site in- of uitschakelen

**Opmerking:** Deze Instelling is alleen beschikbaar voor Tableau Server. Webauthoring is ingeschakeld voor Tableau Cloud en kan niet worden uitgeschakeld.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u webauthoring wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Webauthoring** de optie Werkmappen. Gebruikers mogen werkmappen in de browser bewerken. om de functionaliteit in te schakelen.
    
    Wis het selectievakje om webauthoring voor die site uit te schakelen.
    
    ![Weergaven op uw site niet-bewerkbaar maken](/tableau/current/nl-nl/online/nl-nl/Img/web_author_disable4.png)
3. Als uw site al in productie is en u wilt dat de wijziging onmiddellijk van kracht wordt, start u de server opnieuw op.
    
    Anders wordt de wijziging pas van kracht nadat het cachen van de serversessie is verlopen of de volgende keer dat gebruikers zich aanmelden nadat ze zich hebben afgemeld.

### Opmerkingen

- Wanneer u webauthoring inschakelt, moet u ervoor zorgen dat de machtigingsregel voor een gebruiker of groep in de juiste werkmappen of weergaven de mogelijkheid **Webbewerking** toestaat.
- Als u webauthoring op een productiesite uitschakelt en de laatste stap om de server opnieuw op te starten niet voltooit, kunnen gebruikers nog steeds toegang tot authoring hebben totdat hun sessiecache verloopt of ze zich afmelden.

## Bekijken welke sites webauthoring toestaan

Om te bevestigen welke sites webauthoring toestaan, selecteert u in het site-selectiemenu bovenaan Alle sites beheren en gaat u naar de pagina Sites.

![Op de pagina Sites staat welke sites webauthoring toestaan.](/tableau/current/nl-nl/online/nl-nl/Img/web_author_disable3.png)

## Over joins op basis van meerdere databases

Om de prestaties van joins op basis van meerdere databases te verbeteren, beslist Tableau nu standaard of joins binnen Tableau moeten worden uitgevoerd met Hyper, of dat data als tijdelijke tabel naar de verbonden livedatabase moeten worden verplaatst en joins daar moeten worden uitgevoerd.

De optie in Instellingen voor elke site om joins op basis van meerdere databases te configureren is nog wel zichtbaar, maar de standaardinstelling kan niet meer worden gewijzigd.

![Instelling voor joins op basis van meerdere databases, met opties om joins altijd in de database uit te voeren of Tableau te laten beslissen waar de join moet plaatsvinden.](/tableau/current/nl-nl/online/nl-nl/Img/cross_database_join_web_setting.png)

Zie [Prestaties verbeteren voor joins op basis van meerdere databases](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm#cross_dbase_joins_perf) voor meer informatie.