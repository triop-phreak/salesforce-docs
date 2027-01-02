---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8332deb6592f41627695b59587edcc98308ec5763db10fd6a44ed172569869e
title: Acties door recente gebruikers
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f921d5301ab01ebbfea5267619322d7426904594c164732cf5ef4144ac010ec1
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties door recente gebruikers

In de weergave Acties door recente gebruikers ziet u welke aangemelde gebruikers actief zijn geweest in Tableau Server in de afgelopen 24 uur. Dit kan handig zijn als u onderhoudsactiviteiten moet uitvoeren en wilt weten hoeveel en welke gebruikers dit zal beïnvloeden, en wat ze aan het doen zijn in Tableau Server.

De weergave geeft aan welke gebruikers Actief, Recent actief en Inactief zijn die momenteel zijn aangemeld bij Tableau Server. Voor deze weergave is een actieve gebruiker iemand die in de afgelopen vijf minuten een actie heeft uitgevoerd. Een recent actieve gebruiker is iemand die in de afgelopen 30 minuten voor het laatst een actie heeft uitgevoerd en een inactieve gebruiker is iemand die meer dan 30 minuten geleden voor het laatst een actie heeft uitgevoerd. De acties worden weergegeven in het onderste gedeelte van de weergave.

![Een tabel met twee gedeelten. Het eerste gedeelte bevat een lijst met gebruikers, de bijbehorende sitenamen en het tijdstip van hun laatste activiteit. In het tweede gedeelte wordt een spreidingsdiagram van de gebruikersacties in de loop van de tijd weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_recentuser.png)

Selecteer een gebruiker om alleen de acties te zien die deze gebruiker onlangs heeft uitgevoerd. Wijs met de muis een actie aan om details van de actie te zien.

![Knopinfo toont het type actie dat een gebruiker voor het laatst heeft uitgevoerd en wanneer de actie plaatsvond.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_user_recent01.png)