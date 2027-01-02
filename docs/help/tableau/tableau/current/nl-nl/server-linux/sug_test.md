---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 774cd693d9938a8fa991a3f1b4fdd5a84479981c27cdc4773d38b701655811a9
title: De upgrade testen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sug_test.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sug_test.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 256c83550ebd53aba8bb0eacd6f219756f81032a45bc6e846629db9e0616f236
description: Test a Tableau Server upgrade in a test environment.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De upgrade testen

De beste manier om te leren welke invloed een upgrade van Tableau Server zal hebben op uw huidige omgeving, is om deze te testen. Als u weet welke gevolgen een upgrade heeft voor uw gebruikers en uw server, kunt u de upgrade beter plannen en communiceren vóórdat deze daadwerkelijk wordt uitgevoerd. Zo voorkomt u dat uw gebruikers voor verrassingen komen te staan.

Als u een Tableau Server\-testomgeving heeft: dit is een geweldige plek om de upgrade te testen.

We raden de volgende volgorde aan voor het testen van een upgrade van Tableau Server:

1. [Een testomgeving voorbereiden](#create-test-environment)
2. [De testomgeving upgraden](#upgrade-test-environment)
3. [Bevestigen dat bestaande functionaliteit werkt](#confirm-existing-functionality)
4. [Prestaties en gebruikersacceptatie testen](#Performance-and-user-acceptance-testing)
5. [Nieuwe functies testen](#test-new-features)
6. [Communiceren over de upgrade](#communicate)

## Een testomgeving voorbereiden

Creëer om te beginnen een testomgeving die uw productie-omgeving zo goed mogelijk benadert. Hoe dichter uw testomgeving bij de daadwerkelijke omgeving ligt die u gaat upgraden, hoe nauwkeuriger u een beeld krijgt van de gevolgen van de upgrade. Dit omvat identieke of vergelijkbare hardware en besturingssystemen, evenals dezelfde verificatie-opties en netwerktoegang.

Wanneer u een testcomputer of virtuele machine gereed hebt, volgt u deze stappen om een testomgeving te creëren.

1. Maak in de bestaande productieomgeving een back-up van Tableau Server met de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm)`.
    
    Zie [Een back-up maken vóór een upgrade](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm#Creating2) voor meer informatie.
2. Installeer op uw testomgeving dezelfde versie van Tableau Server als in uw productie-omgeving.
    
    **Opmerking:** u kunt het installatieprogramma voor uw huidige versie downloaden via de [Alternatieve downloadsite](http://www.tableau.com/nl-nl/support/esdalt).
3. Herstel uw bestaande databasedata met de opdracht `[tsm maintenance restore](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm3)`.
    
    Zie [Herstellen van een back-up](https://help.tableau.com/current/server-linux/nl-nl/db_restore.htm) voor meer informatie.
4. Repliceer uw bestaande Tableau Server\-configuratie handmatig.
    
    U moet bepaalde aspecten van uw omgeving handmatig configureren, omdat bij het herstellen van de Tableau-database geen configuratiedata en aanpassingen worden meegenomen.

## De testomgeving upgraden

Volg de juiste stappen om de testomgeving te upgraden:

- [Tableau Server upgraden (Linux)](https://help.tableau.com/current/server-linux/nl-nl/sug_plan.htm)

## Bevestig dat alles werkt zoals verwacht

Nadat u de nieuwe versie van Tableau Server in uw testomgeving hebt geïnstalleerd en geconfigureerd, bent u klaar om te testen. U dient de fundamentele functies en eventuele speciale aspecten van de server te testen waar uw organisatie afhankelijk van is. Als er bijvoorbeeld belangrijke abonnementen zijn waar uw organisatie afhankelijk van is, zorg er dan voor dat u deze test.

Dit zijn enkele testgebieden waar u rekening mee moet houden:

- **Serverprocessen**. Meld u aan bij Tableau Server als serverbeheerder en open vervolgens de pagina Serverstatus om te controleren of alle services en processen naar verwachting worden uitgevoerd (ook op alle extra knooppunten als dit een gedistribueerde installatie is).
- **Gebruikerstoegang**. Bevestig dat Tableau Server\-gebruikers zich kunnen aanmelden. Test uw normale gebruikersaanmeldingsproces. Laat een aantal gebruikers deelnemen aan de tests om er zeker van te zijn dat ze zich op de verwachte manier kunnen aanmelden en dat ze toegang hebben tot dezelfde inhoud als in uw productieomgeving.
- **Werkmappen en databronnen publiceren**. Laat gebruikers werkmappen en databronnen publiceren vanuit Tableau Desktop om te controleren of alles verloopt zoals gewenst.
- **Gepubliceerde werkmappen weergeven**. Laat gebruikers die bekend zijn met de inhoud de gepubliceerde werkmappen bekijken om te controleren of ze eruitzien zoals verwacht. Testweergaven die in webpagina's (bijvoorbeeld in SharePoint-pagina's) zijn ingesloten.
- **Abonnementen en extractvernieuwingen**. Voer handmatig enkele extractvernieuwingen uit om te bevestigen dat ze goed werken. Voer enkele geplande belangrijke extractvernieuwingen uit om te controleren of ze naar behoren werken.
- **Machtigingen**. Controleer of de machtigingen voor gebruikers en inhoud nog steeds juist zijn ingesteld.
- **Opdrachtregelprogramma's en API's**. Test indien van toepassing de opdrachtregelprogramma's (tsm en tabcmd) en de programmatische toegang via API's.

## Prestaties en gebruikersacceptatie testen

Gebruik hulpmiddelen zoals Tabjolt, Replayer en Scout om prestatie- en gebruikersacceptatietests uit te voeren in uw testomgeving. Zie [Prestatiebewakingstools](https://help.tableau.com/current/server-linux/nl-nl/perf_resources.htm) voor meer informatie over deze en andere tools voor testprestaties.

## Nieuwe functies testen

Bekijk de nieuwe functies die zijn meegeleverd met de versie waarnaar u bijwerkt, en eventuele functies die zijn toegevoegd tussen de versie die u momenteel hebt en de nieuwe versie. Denk na over hoe u uw gebruikers kunt helpen de voordelen van de functies te begrijpen die van toepassing zijn op uw omgeving.

Zie [Releaseopmerkingen Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/whatsnew_server.htm). voor meer informatie over nieuwe functies.

## Communiceren over de upgrade

De beste manier om een upgrade soepel te laten verlopen, is door uw organisatie vooraf te informeren over de upgrade en welke gevolgen deze voor gebruikers kan hebben. Als u gebruikers hebt laten helpen met testen, kunt u hun ervaring gebruiken door hen te laten helpen met het communiceren van de wijzigingen die ze tijdens het testen hebben gezien. U kunt gebruikers ook toegang geven tot de testomgeving als er belangrijke medewerkers zijn die de bijgewerkte versie moeten zien voordat de daadwerkelijke upgrade wordt uitgevoerd.