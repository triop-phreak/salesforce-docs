---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7456627c699c07441704d25fce51349307d4fe102d21f4bb2f09eb15480c651a
title: Set Up a Context Definition for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e33302e7f636e5c62c48a295d1dbc80546af8fa1192c3f22734802f6ae687ce4
description: To support efficient data access for the budgeting and quoting capabilities of Home Health, create a context definition based on the predefined SalesTransactionContext context definition.
products:
  - Health
release: "264"
---
# Set Up a Context Definition for Home Health

To support efficient data access for the budgeting and quoting capabilities of Home Health, create a context definition based on the predefined SalesTransactionContext context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74539e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74539e60 ">To create a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74539e60 ">
              <p>Context Service Admin</p>
              <p>or</p>
              <p style="margin-bottom:0;">Manage Home Health</p>
            </td>

          </tr>
        </tbody>
      </table>

Simplify the sharing and consumption of business application data by using Context Service. A context definition contains the complete set of information required to perform a particular process and it defines the relationship between the nodes and their structure, attributes, context tags, and mapping. Your users can use nodes and attributes to easily access the relevant data from the mapped data source.

Prerequisite: [Turn on Context Services in Setup](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Context Service, and select **Context Definitions**.
2. On the Standard Definitions tab, select the SalesTransactionContext context definition.
3. Click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png), and select **Extend**.
4. Enter a name for the context definition and save your changes.
5. On the Custom Definitions tab, select the extended context definition that you created.
6. On the Map Data tab, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png) corresponding to SalesTransaction, and click **Edit**.
7. Select **Mark as Default** and click **Map**.
8. Activate the context definition.

You can now use this custom context definition to set up a pricing procedure.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US)
- [_Salesforce Help_: Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)