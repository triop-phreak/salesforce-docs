---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a74b48bf849596f54cc9f79d590352bc6a3c84aa777109d61ff54eb88960adad
title: View Rebate Payouts Using ARC Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/view_rebate_payout_arc_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.view_rebate_payout_arc_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29f2dbb8b822371c3ae3fd628e95aebbe266fbc2c44cdc0c72ef55f212cacb87
description: Track rebate relationships by viewing or creating Actionable Relationship Center (ARC) graphs. View connections between transaction journals and member payouts, and add graphs to record pages for clear insights into data dependencies.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# View Rebate Payouts Using ARC Graphs

Track rebate relationships by viewing or creating Actionable Relationship Center (ARC) graphs. View connections between transaction journals and member payouts, and add graphs to record pages for clear insights into data dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled. Requires the Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition, assigned to each user.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6331e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6331e71 ">To access Rebate ARC templates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6331e71 ">
              <p>Access Actionable Relationship Center</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

With the out-of-the-box template, the Rebate Payouts and Payout Explainability graphs appear automatically. If you customize the templates to create new graphs, ‌add the graphs to the respective record pages.

## View Connections

1. From Transaction Journals to Rebate Program Member Payouts: On a Transaction Journal record page, click the **Rebate Payouts** tab.
2. From Rebate Program Member Payouts to Transaction Journals: On a Rebate Program Member Payout record page, click the **Payout Explainability** tab.

## Create a Rebate Payouts Overview Graph Using a Template

Use the Rebate Payouts Overview template in Actionable Relationship Center (ARC) to create a graph that shows how transaction journals contribute to rebate program member payouts and total rebate outcomes.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center** within Feature Settings.
2. Select **New Relationship Graph**.
3. Select the **Rebate Payouts Overview** template.
4. Enter a label. We suggest Rebate Payouts Overview. The developer name is auto-filled.
5. Save your changes.

The ARC graph appears automatically on the respective record pages when using the out-of-the-box template. If you've customized the template to create a new graph, follow these steps to add the Rebate Payouts Overview graph to a Transaction Journal record page.

## Add the Graph to a Transaction Journal Record

If you’ve customized the template to create a new graph, follow these steps to add and display the Rebate Payouts Overview Graph on a Transaction Journal record.

1. Navigate to a Transaction Journal record page.
2. Click **Setup**, and select **Edit Page**.
3. From the component list, select **ARC Relationship Graph** and drag it onto the page.
4. Enter a label. We suggest Rebate Payouts Overview.
5. For graph name, select the graph you created.
6. Save and activate the page.
7. Verify that the graph displays correctly on the transaction journal record page.

## Configure Rebate Payouts Tab Visibility

Display the Rebate Payouts tab only for transaction journals with Rebates as the usage type. This ensures the tab is visible for relevant transaction journals and hidden for others to minimize distractions.

1. On the transaction journal record, click **Setup** and select **Edit Page**.
2. Click the **Rebate Payouts** tab. The properties for this component appear in the right-hand sidebar.
3. In the right-hand sidebar, locate the **Set Component Visibility** section, and click **Add Filter**.
4. Create a filter with the following criteria:
    1. Field: Usage Type
    2. Operator: Equal
    3. Value: Rebates
5. Click **Done** to apply the filter.
6. Save your changes.

## Create a Payout Explainability Overview Graph Using a Template

Use the Payout Explainability Overview template in Actionable Relationship Center (ARC) to create a graph that shows how individual member payouts are linked to the underlying transaction journals and aggregate calculations.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center** within Feature Settings.
2. Select **New Relationship Graph**.
3. Select the **Payout Explainability Overview** template.
4. Enter a label. We suggest Payout Explainability Overview. The developer name is auto-filled.
5. Save your changes.

## Add the Graph to a Rebate Program Member Payout Record

If you’ve customized the template to create a new graph, follow these steps to add and display the Payout Explainability Overview Graph on a Rebate Program Member Payout Record.

1. Navigate to a Rebate Program Member Payout record page.
2. Click Setup, and select **Edit Page**.
3. From the component list, select **ARC Relationship Graph** and drag it onto the page.
4. Enter a label. We suggest Payout Explainability Overview.
5. For graph name, select the graph you created.
6. Save and activate the page.
7. Verify that the graph displays correctly on the rebate program member payout record page.

![A Rebate Payouts Overview template in a transaction journal record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/rebates_arc_graph.png)