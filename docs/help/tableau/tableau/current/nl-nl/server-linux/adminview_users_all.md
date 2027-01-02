---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 904f97da67cfe2cfb7bae719d601367809d53dfe91e8d5bd09716d46f6fa9dcf
title: Acties door alle gebruikers
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5540dc886f2a7d25b41546891a768a7f992b6dc45b68424d82f1b1b9c1889a9b
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties door alle gebruikers

De weergave Acties door alle gebruikers geeft u inzicht in hoe uw Tableau Server\-installatie wordt gebruikt. U kunt de weergave filteren op acties en tijdsbereik. Serverbeheerders kunnen filteren op site. Totaal aantal gebruikers toont het aantal gebruikers dat een actie heeft uitgevoerd. Deze waarde wordt door geen enkel filter beïnvloed. Het Aantal actieve gebruikers toont het aantal actieve gebruikers dat een van de geselecteerde acties heeft uitgevoerd.

![Een lijndiagram geeft de acties weer die gebruikers op een server hebben uitgevoerd gedurende een periode van zeven dagen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_user_access.png)

Maximaal drie afzonderlijke groepen tijdlijnen laten zien hoe gebruikers Tableau Server gebruiken gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen zeven dagen). Als er voor een bepaalde groep geen acties zijn geselecteerd, wordt die groep niet weergegeven. Mogelijke groepen zijn:

- Toegang en interacties: deze groep toont uw aanmeldingsactiviteiten, toegang tot weergaven en gebruik van databronnen.
- Publiceren en downloaden: deze groep toont het publiceren en downloaden van flows, werkmappen en databronnen.
- Abonnementen: deze groep toont het aantal verzonden abonnementsmails voor werkmappen en weergaven. Het aantal flowuitvoeringen wordt ook weergegeven.

Gebruik de legenda onderaan om een subset van de weergegeven acties te bekijken. Klik op een enkele actie om de regel voor de actie te highlighten of gebruik **Ctrl + klik** op meerdere acties om er meer dan één te highlighten. Om de selectie te wissen en alle geselecteerde acties weer te geven, klikt u op een actie in de legenda.