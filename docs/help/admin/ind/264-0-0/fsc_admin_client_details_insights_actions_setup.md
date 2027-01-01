---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 713b59c4d370a147349074cd2add21715cc5366d8957561200a76597ec276d8b
title: Set up and Configure Insights and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_insights_actions_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_insights_actions_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1338e4176755ef1a9f4c7d17701e267eb15a1bf7b64d298b37ac547ad6ca2f9c
description: Configure Insights and Actions to surface timely, prioritized recommendations from Run My Day on account record pages, so advisors can act on critical next steps without switching to a separate system.
products:
  - Financial Services
release: "264"
---
# Set up and Configure Insights and Actions

Configure Insights and Actions to surface timely, prioritized recommendations from Run My Day on account record pages, so advisors can act on critical next steps without switching to a separate system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d360499e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d360499e66 ">To edit Lightning components in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d360499e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Insights and Actions shows top-priority insights and recommended actions from Run My Day on person account and household account record pages. Examples of insights include portfolio drops and upcoming life events.

Before you begin, set up Run My Day in your org. Run My Day setup includes cloning and activating the required flows, creating a Run My Day definition, and activating insight definitions. See [Set Up Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&release=264.0.0&type=5 "Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.").

1. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
2. Go to the Client Detail section.
3. Next to the record page you want to configure, click **Go to Lightning App Builder**.
4. Click the Insights and Actions component on the record page to open its properties.
5. In the properties panel, set these attributes.
    1. In the Select Run My Day definition field, select the Run My Day definition to use for this record page. Use the prebuilt Wealth Manager definition or create a definition that suits your business needs. See [Set Up Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&release=264.0.0&type=5 "Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.").
    2. In the Maximum Insights field, set the maximum number of insights to show on this record page. The default is 10 and the maximum number of insights that you can show is 50.
        
        For household accounts, the component retrieves insights for all household members and uses a member field to identify which individual each insight belongs to.
6. Save and activate the page.