---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73b3982f4c268ff83c268bf4a1541fca4231d9db95d6072b6b17d72d79abc5f9
title: Create a Query Condition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_query_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5303d87375890a81a57bd53992c3b356605b9365bbc25cb7409264f8e6b63cfa
description: Query conditions are the logic that determines the criteria for filtering records, and represents one of the conditions in the WHERE clause of an SOQL query.
products:
  - Consumer Goods
release: "264"
---
# Create a Query Condition

Query conditions are the logic that determines the criteria for filtering records, and represents one of the conditions in the WHERE clause of an SOQL query.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72151e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72151e66 ">To create a query parameter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72151e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types.**
2. For Query Conditions, click **Manage Records**.
3. Click **New**.
4. Add a label and name.
5. Select **Active**.
6. Select a query definition.
7. In Condition Text, enter the logic.
    
    Info: This field references the Query Parameter Order field values.
8. Save your changes.