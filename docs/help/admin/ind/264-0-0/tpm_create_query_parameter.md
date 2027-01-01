---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280890dfe844c87d5270e1d20e56686f79a4dd118c9af32eda95c9685ce126a7
title: Create a Query Parameter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_query_parameter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_parameter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad58bf1d31c26bc7ae47f27d9f87e61034d74366d58f283f362077cee6e81c0
description: Query parameters are the variables used in a query condition.
products:
  - Consumer Goods
release: "264"
---
# Create a Query Parameter

Query parameters are the variables used in a query condition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85521e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85521e66 ">To create a query parameter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85521e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types.**
2. For Query Parameters, click **Manage Records**.
3. Click **New**.
4. Add a label and a name.
5. Select a parameter type.
    - Static: If the parameter value remains unchanged
    - UI Driven: If the parameter value is dynamically added based on the query UI
    - Contextual: If the parameter value is derived from a contextual object
6. Enter a unique number as the order of the query parameter.
    
    All related query parameters must be sequential and one record must have the parameter order value set to 0. To ensure that you enter a unique number, check the query parameters added to the query definition.
7. To add a single quotation to the supplied parameter value, select **Requires Single Quotation**.
8. Select a query definition.
9. If the parameter type is Contextual, enter a default value of the parameter.
10. If the parameter type is Static or Contextual, enter a parameter value.
    
    If the parameter type is Contextual, enter a field name for the contextual object. If the parameter type is Static, enter the list with actual values for the query parameter record, each value in a new line.
11. Save your changes.