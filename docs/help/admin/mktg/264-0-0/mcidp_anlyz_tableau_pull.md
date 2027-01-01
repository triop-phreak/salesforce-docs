---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f1c537b3306958d372e847dc6022addef018bb8b1cc9361af962060573cf53
title: Use a Connector in Tableau to Pull Reports from MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_tableau_pull.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_tableau_pull.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95811f7d886f93502a60662622d47633e945264f79ec7d1861b54f44c479a5c
description: Connect to MDP from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Datorama connector.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use a Connector in Tableau to Pull Reports from MDP

Connect to MDP from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Datorama connector.

If you’re using a Tableau version earlier than 2021.2, you must download the Datorama connector and driver from the [Tableau Extension Gallery](https://extensiongallery.tableau.com/connectors/181?version=2020.3&per-page=50). It’s highly recommended that you upgrade to the latest version to ensure a smoother process.

From 2021.2 and later, the Datorama connector is included; however you still need to download the driver from the [Tableau Extension Gallery](https://extensiongallery.tableau.com/connectors/181?version=2020.3&per-page=50)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note The Datorama Connector in Tableau is supported in Tableau 2020.3 and later.

1. In Tableau, click **Connect**.
2. Select **Datorama by Salesforce**.
3. Enter your MDP information:
    1. From the **Environment Platform** dropdown list, select your Datorama/MDP platform, which you can obtain from the Datorama URL.
    2. Enter your Datorama/MDP workspace ID. You can find the ID either inside the URL or by going to your workspace settings.
        
        ![Find Tableau workspace ID in browser URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_url.png)
    3. For your access token, in MDP, go to **Explore** and select **Tableau Data Connection**. Click **Copy Token**, and paste the token into Tableau.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
        
        Note If this is the first time you’re activating, you must first generate a token in MDP. Click **Activate Tableau Connector**, and then click **Generate**.
        
        - As part of the activation, determine when to refresh the tables that the connector accesses.
        - The token is generated at the workspace level, so all users in the workspace have the same token. You can change the token or revoke it.
        - When using the connector, you don’t need to create feeds of Tableau reports for delivery in MDP, use your Tableau Reports instead.
        
        ![Copy Tableau token](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_copy_token.png)
    4. Click **Sign In**. All your Tableau reports from MDP appear under **Table**.
        
        ![View Tableau reports from the Tables menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_tables.png)
    5. If you don’t see a new report under Table, go to the **Datorama Connector** in Tableau tab and click **Run Now** to refresh the reports.
        
        ![Run tableau to refresh reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_run.png)
    6. When you see the reports that you need, drag them in Tableau and visualize your data.
        
        ![Drag report into Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_drag_report.png)
        
        ![Visualize report in Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_visualize.png)