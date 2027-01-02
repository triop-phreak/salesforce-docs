---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 478ce4c55c0fc5ca7d8f087b419b0778ce7436a814d77623c0ab2ac22ceb6981
title: Tableau Server-computers met meerdere knooppunten opnieuw starten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4111530d0d3d5dc578cc2d1b556e7d28f1b164f3c576aa3b62139499b9371d38
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-computers met meerdere knooppunten opnieuw starten

Voor het opnieuw starten van de computers waarop een installatie van Tableau Server met meerdere knooppunten wordt uitgevoerd, moet u een paar specifieke stappen volgen.

Om computers opnieuw te starten waarop een Tableau Server-installatie met meerdere knooppunten wordt uitgevoerd:

1. Stop Tableau Server. Om dit te doen:
    
    1. Open een terminalsessie op het eerste knooppunt.
    2. Voer deze tsm-opdracht uit:
        
        tsm stop
    3. Wacht tot Tableau Server is gestopt.
2. Start de computers met extra knooppunten opnieuw. Dit zijn alle andere computers _behalve_ de computers die TSM Controller uitvoeren.
3. Wacht totdat alle computers met extra knooppunten volledig opnieuw zijn gestart, inclusief de daar geïnstalleerde Tableau Services Manager-processen (TSM).
4. Start de computer met het initiële knooppunt (de computer waarop de TSM Controller wordt uitgevoerd) opnieuw. Wanneer Tableau Server volledig opnieuw is gestart en actief is, moeten de verbindingen met elk extra knooppunt worden hersteld.