---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dde3adf3b965434f49c0607e4db9175cf4c0afe6b56b2262ed7941a246f7c7c
title: Set Up Revenue Insight Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_set_up_revenue_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_revenue_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d58d4ee494b5ffa9a4a90cc896db959ccadc73aba8eb87ed21b714008504ca7e
description: To use Revenue Insight features, turn on the required features and assign permissions.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Revenue Insight Agent

To use Revenue Insight features, turn on the required features and assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d100833e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100833e79 ">To create agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100833e79 ">
              <p>Agent Access</p>
              <p>Agentforce Default Admin</p>
              <p>Apply Promotions on Sales Transactions</p>
              <p style="margin-bottom:0;">Promotion Viewer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100833e79 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100833e79 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search and select **Revenue Settings**.
2. Turn on **Revenue Insights.**
3. [Set Up Agentforce for Revenue Management.](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US)
4. [Create a permission set.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
    1. On the permission set, open Agent Access, and click **Edit.**
    2. [Assign the permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US) to the user by selecting the agent’s name.
    3. Click **Save.**
5. Add **Renewal Quotes**to the Account page.
    1. On the Account page, select **Edit Page.**
    2. Find **Renewal Quotes**, drag and drop it in the page layout.
6. Customize the Quote Recommendation Aggregation Summary prompt template.
    1. From Setup, in the Quick Find box, search and select **Prompt Builder**.
    2. Find and select **Quote Recommendation Aggregation Summary** prompt template.
    3. To customize the template, select **Save as a New Version**. Now the template can be customized.
    4. Save and activate the prompt template.

## Set Up Renewal Flow

Configure the Automatically Renew Expiring Assets flow so it applies Revenue Insights recommendations, and then sync your context definitions to pick up the change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Turn on Revenue Insights in Revenue Settings so renewal quotes automatically reflect recommended terms.

1. From Setup, in the Quick Find box, find and select **Flows**.
2. Select the **Automatically Renew Expiring Assets** flow and click **Save as New Flow**.
3. Add a Transform element above the Initiate Renewal element in the new flow and name it `Set Recommendation`.
4. In the Set Recommendation element, create a variable resource with a boolean data type named `IsRecommendationEnabled.`
5. Next to Target Data, click **Apex-Defined** and then select **ConnectApi.TransactionsOptionsInputRepresentation.**
6. Connect the dot on the source variable to the dot on the target field to map them.
7. On the Initiate Renewal element, select **Transaction Options**.
8. Select the outputs from Set Recommendation, and then set Output Type to **Quote**.
9. Save the flow as a new version, and then activate it.
10. From Setup, go to Custom Definition in Context Definitions, and then sync every context definition extended from the `SalesTransactionContext__stdctx` context definition.