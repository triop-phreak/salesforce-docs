---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8479a2ff023681d3307b46abe3f22214f2683bb2e64d23cb1fa39bef8f33fae
title: Tableau Server-computers met meerdere knooppunten opnieuw starten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c7c0757ab24fcce7ad6204b028f4049b7faa74177dfcf46e790811719bf95cc
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-computers met meerdere knooppunten opnieuw starten

Voor het opnieuw starten van de computers waarop een installatie van Tableau Server met meerdere knooppunten wordt uitgevoerd, moet u een paar specifieke stappen volgen.

Om computers opnieuw te starten waarop een Tableau Server-installatie met meerdere knooppunten wordt uitgevoerd:

1. Stop Tableau Server. Om dit te doen:
    
    1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
    2. Voer deze tsm-opdracht uit:
        
        tsm stop
    3. Wacht tot Tableau Server is gestopt.
2. Start de computers met extra knooppunten opnieuw. Dit zijn alle andere computers _behalve_ de computers die TSM Controller uitvoeren.
3. Wacht totdat alle computers met extra knooppunten volledig opnieuw zijn gestart, inclusief de daar geïnstalleerde Tableau Services Manager-processen (TSM).
4. Start de computer met het initiële knooppunt (de computer waarop de TSM Controller wordt uitgevoerd) opnieuw. Wanneer Tableau Server volledig opnieuw is gestart en actief is, moeten de verbindingen met elk extra knooppunt worden hersteld.