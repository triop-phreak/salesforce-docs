---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 395a0935c71fb3e88ab9aa7b3553512cdfa794a969e6154e3595bdac9c2521f8
title: Acties door specifieke gebruiker
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b0a2b949b2f0f861488c8052ca6dbc2b31b123836249e21d0280d4269c8be4a
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties door specifieke gebruiker

De weergave Acties door specifieke gebruiker geeft u inzicht in hoe individuele gebruikers werken in uw Tableau Server\-installatie. U kunt de weergave filteren op gebruikersnaam, acties en tijdsbereik. Serverbeheerders in installaties op meerdere sites kunnen filteren op site.

![De visualisatie geeft de serveracties van een gebruiker van de afgelopen week weer, met aparte regels voor elk type actie, waaronder die voor toegang en interacties, publiceren en downloaden, en abonnementen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/adminview_user_specific.png)

Maximaal drie afzonderlijke groepen tijdlijnen laten zien hoe een geselecteerde gebruiker Tableau Server gebruikt gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen zeven dagen). Als er voor een bepaalde groep geen acties zijn geselecteerd, of als er geen acties zijn ondernomen, wordt die groep niet weergegeven. Mogelijke groepen zijn:

- Toegang en interacties: deze groep toont uw aanmeldingsactiviteiten, toegang tot weergaven en gebruik van databronnen. Dit betekent dus elke interactie met een databron door de geselecteerde gebruiker, inclusief extractvernieuwingen die door die gebruiker zijn gepland of toegang van de gebruiker tot een werkmap die aan die databron is gekoppeld.
- Publiceren en downloaden: deze groep toont het publiceren en downloaden van flows, werkmappen en databronnen.
- Abonnementen: deze groep toont het aantal verzonden abonnementsmails voor werkmappen en weergaven. Het aantal flowuitvoeringen wordt ook weergegeven.

Een staafdiagram onderaan de weergave laat zien welke items de geselecteerde gebruiker gebruikt.

Gebruik de legenda onderaan om een subset van de weergegeven acties te bekijken. Klik op een enkele actie om de regel voor de actie te highlighten of gebruik **Ctrl + klik** op meerdere acties om er meer dan één te highlighten. Om de selectie te wissen en alle geselecteerde acties weer te geven, klikt u op een actie in de legenda.