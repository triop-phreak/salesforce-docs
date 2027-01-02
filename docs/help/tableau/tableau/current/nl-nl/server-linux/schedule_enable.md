---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fe724b0ad8391380f1b8fc04b6ab68938f1d0f0714b071415f673605e0d9cc9
title: Planning van extractvernieuwing en foutmeldingen inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/schedule_enable.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/schedule_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 378fbdabc67bce85ab3717c3778d8afa1d92f5e557c680998d497681de4cf3c9
description: Enable extract refresh scheduling and failure notifications on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Planning van extractvernieuwing en foutmeldingen inschakelen

Uw uitgevers kunnen extractvernieuwingen inplannen wanneer aan twee voorwaarden is voldaan:

- Tableau Server is geconfigureerd om e-mailberichten te verzenden wanneer extractvernieuwing mislukt. Dit wordt geconfigureerd door een Tableau Server Manager (TSM)-beheerder en is standaard ingeschakeld. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server-linux/nl-nl/email.htm) voor details.
- De site of sites waarvoor u uitgevers wilt toestaan om extractvernieuwingen te plannen, zijn geconfigureerd om een e-mail te verzenden wanneer de vernieuwing mislukt. Dit wordt geconfigureerd door een serverbeheerder in Tableau Server en is standaard ingeschakeld. In de onderstaande instructies wordt uitgelegd hoe u dit kunt doen als deze optie niet is ingeschakeld.

Als u planning inschakelt, kunt u beslissen of u ook het verzenden van e-mail naar eigenaren van databronnen of werkmappen die worden vernieuwd, wilt inschakelen wanneer die extractvernieuwingen niet succesvol zijn. Hieronder kunt u meer lezen over deze e-mails. Wanneer u meldingen over mislukte vernieuwingen inschakelt, kunnen de eigenaren van de inhoud waarvoor vernieuwingen zijn gepland, zich individueel afmelden door hun accountinstellingen te wijzigen.

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Ga naar het tabblad Algemeen van de pagina Instellingen voor de site die u voor abonnementen wilt configureren:
    
    - Als u één site hebt, klikt u bovenaan het browservenster op Instellingen en Algemeen.
    - Als u meerdere sites hebt, selecteert u de site die u wilt configureren en klikt u op Instellingen en Algemeen.
3. Op de pagina Algemeen doet u het volgende:
    
    - Scroll naar de instellingen van Meldingen beheren en schakel Jobs extraheren in.
        
        Als een geplande vernieuwing voor een bepaalde databron mislukt, wordt de e-mail alleen verzonden naar de eigenaar van die databron, niet naar de eigenaren van werkmappen die verbinding met die databron maken.
    - Schakel onder Ingesloten referenties beide opties in om uitgevers de mogelijkheid te geven om referenties in te sluiten en vernieuwingen van extracten te plannen. (Voor automatische vernieuwingsschema's zijn ingesloten referenties vereist, dus Tableau Server kan rechtstreeks toegang tot data krijgen.)
        
        **Opmerking:** op een server met meerdere sites zijn foutmeldingen een site-instelling en zijn ingesloten referenties een serverinstelling. Om ingesloten referenties op een server met meerdere sites te configureren, selecteert u Alle sites beheren en daarna Instellingen.

## Planningen beheren vanaf de server

In uw organisatie kan het handiger zijn om de ingesloten referenties en vernieuwingsschema's centraal vanaf de server te beheren. Als u dat doet, wilt u mogelijk de selectievakjes in het gedeelte Ingesloten referenties uitschakelen die in de bovenstaande stappen worden beschreven, zodat Tableau Desktop\-uitgevers geen planningsopties zien tijdens het publiceren.

Door planningen centraal te beheren, kunt u taken voor de distributie van extractvernieuwing en abonnementen inschakelen, zodat u deze kunt uitvoeren wanneer de meeste mensen offline zijn. Ook kunt u hiermee controleren welke inlogdata in verbindingen zijn opgenomen.

## Hoe e-mails over mislukte vernieuwingen werken

In de e-mailmelding over een mislukte extractvernieuwing worden de naam van het extract en de locatie op de server vermeld, evenals het tijdstip van de laatste succesvolle vernieuwing, het aantal opeenvolgende keren dat de vernieuwing is mislukt en de reden voor de mislukking en een mogelijke oplossing.

Na vijf opeenvolgende fouten wordt het vernieuwingsschema opgeschort tot u of de eigenaar van de data actie onderneemt om de oorzaak van de fout te verhelpen, bijvoorbeeld door de databasereferenties of het pad naar het oorspronkelijke databestand bij te werken.

## Schakel e-mails over mislukte vernieuwingen in voor niet-beheerders

**Opmerking:** Deze optie is niet beschikbaar voor gepubliceerde databronnen die zijn gemaakt of vernieuwd via Bridge.

Standaard ontvangen alleen inhoudseigenaren meldingen als er een probleem is met het vernieuwen van een extract. Beheerders kunnen er echter ook voor kiezen om meldingen te ontvangen wanneer een extractie mislukt.

Om e-mailmeldingen in te schakelen wanneer een extractie is mislukt, opent u het contextmenu (**...**), selecteert u in het extract-dashboard Extractiefoutmelding en selecteert u **Ja** om meldingen te ontvangen of **Nee** om meldingen te stoppen.

![Menu met melding over een mislukte extractie](/tableau/current/nl-nl/server-linux/nl-nl/Img/extract_failure_notify_menu.png "contextmenu")

**Opmerking**: Als de huidige gebruiker eigenaar is van het extract, is de mogelijkheid om foutmeldingen in of uit te schakelen niet beschikbaar via het contextmenu.

### Hoe de laatste succesvolle vernieuwingsdatum wordt bepaald

De datum en tijd van de laatste succesvolle vernieuwing worden weergegeven als die laatste vernieuwing binnen een aantal dagen heeft plaatsgevonden. Standaard is dit 14 dagen en deze waarde is ingesteld in `wgserver.alerts.observed_days`. Als het aantal dagen sinds de laatste succesvolle vernieuwing het in deze instelling opgegeven aantal dagen overschrijdt, wordt in het bericht in de e-mail 'niet in de laatste _N_ dagen' weergegeven.