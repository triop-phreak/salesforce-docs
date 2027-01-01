---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a97bcc904fd925005a10a9c56cf947957b423e717d29f0a17d5d14f1d5f5d1cb
title: Use a Connector in Tableau to Pull Reports from Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_tableau_pull.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau_pull.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b174c16268f92839db6d7f0690de21907ddd1b6640aacfc116949056b0fa46a
description: Connect to Marketing Cloud Intelligence from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Marketing Cloud Intelligence connector.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use a Connector in Tableau to Pull Reports from Marketing Cloud Intelligence

Connect to Marketing Cloud Intelligence from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Marketing Cloud Intelligence connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89480e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89480e38 ">To use the Marketing Cloud Intelligence connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89480e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

If your Tableau version is 2021.1 or earlier, download the Marketing Cloud Intelligence connector and driver from the [Tableau Exchange](https://exchange.tableau.com/).

If you use Tableau 2021.2 or later, the Marketing Cloud Intelligence connector is included, you still need to download the driver from the Tableau Exchange.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The Marketing Cloud Intelligence Connector in Tableau is supported in Tableau 2020.3 and later.

1. In Tableau, click **Connect**.
2. Select **Marketing Cloud Intelligence \[Datorama\] by Salesforce**.
3. Enter your Intelligence information:
    1. From the **Environment Platform** dropdown list, select your Intelligence platform, which you can obtain from the Marketing Cloud Intelligence URL.
    2. Enter your Intelligence workspace ID. You can find the ID either inside the URL or by going to your workspace settings.
        
        ![Find Tableau workspace ID in browser URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_url.png)
    3. For your access token, in Marketing Cloud Intelligence, go to **Analyze & Act** and select **Tableau Data Connection**. Click **Copy Token**, and paste the token into Tableau.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note If this is the first time you’re activating, you must first generate a token in Marketing Cloud Intelligence. Click **Activate Tableau Connector**, and then click **Generate**.
        
        - As part of the activation, determine when to refresh the tables that the connector accesses.
        - The token is generated at the workspace level, so all users in the workspace have the same token. You can change the token or revoke it.
        - When using the connector, you don’t need to create feeds of Tableau reports for delivery in Marketing Cloud Intelligence, use your Tableau Reports instead.
        
        ![Copy Tableau token](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_copy_token.png)
    4. Click **Sign In**. All your Tableau reports from Marketing Cloud Intelligence appear under **Table**.
        
        ![View Tableau reports from the Tables menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_tables.png)
    5. If you don’t see a new report under Table, go to the **Marketing Cloud Intelligence \[Datorama\] Connector** in Tableau tab and click **Run Now** to refresh the reports.
        
        ![Run tableau to refresh reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_run.png)
    6. When you see the reports that you need, drag them in Tableau and visualize your data.
        
        ![Drag report into Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_drag_report.png)
        
        ![Visualize report in Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_visualize.png)