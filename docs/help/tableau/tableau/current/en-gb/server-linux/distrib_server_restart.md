---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36d3afa1a6d237475045c1cca3312698d1300d1bc079921cd02805c256f7a85e
title: Restart Multi-Node Tableau Server Computers
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c7cba0f0234114963b84b8a4843b364621ec833b75982e61ba94514d2f040c0
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Skip to main content](#main-content)

# Restart Multi-Node Tableau Server Computers

Restarting the computers running a multi-node installation of Tableau Server requires that you follow a few specific steps.

To restart computers running a multi-node installation of Tableau Server:

1. Stop Tableau Server. To do this:
    
    1. On the initial node, open a terminal session.
    2. Run this tsm command:
        
        tsm stop
    3. Wait until Tableau Server is stopped.
2. Restart the additional node computers. These are all the other computers _except_ for the one running TSM Controller.
3. Wait until each of the additional node computers has completely restarted, including the Tableau Services Manager (TSM) processes installed there.
4. Restart the initial node computer (the computer running TSM Controller). When it has completely restarted and Tableau Server is running, connections to each additional node should be restored.