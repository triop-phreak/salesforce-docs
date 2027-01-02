---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2108a3d12b8e19b865d44752c6ad8ee3220525540586907ce7999734ed3881c4
title: Restart Multi-Node Tableau Server Computers
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d51c037c353cdda83637aa8ca66a93fc9ab1229349605fca0f06973d79716e0f
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Skip to main content](#main-content)

# Restart Multi-Node Tableau Server Computers

Restarting the computers running a multi-node installation of Tableau Server requires that you follow a few specific steps.

To restart computers running a multi-node installation of Tableau Server:

1. Stop Tableau Server. To do this:
    
    1. On the initial node, open a command prompt as administrator.
    2. Run this tsm command:
        
        tsm stop
    3. Wait until Tableau Server is stopped.
2. Restart the additional node computers. These are all the other computers _except_ for the one running TSM Controller.
3. Wait until each of the additional node computers has completely restarted, including the Tableau Services Manager (TSM) processes installed there.
4. Restart the initial node computer (the computer running TSM Controller). When it has completely restarted and Tableau Server is running, connections to each additional node should be restored.