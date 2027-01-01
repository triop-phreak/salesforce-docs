---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee2373c88f98320a27bf5e17c299750fc42f824f47eb0452d96dea37c8d71df0
title: Assign Prospects During Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_assign_prospects_during_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_assign_prospects_during_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1128268ebbafdb8232765683bc0ef7c461ae47cc66762ef919865f5fcdad13
description: You can assign or reassign prospects during an import.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Prospects During Import

You can assign or reassign prospects during an import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41787e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41787e38 ">To import prospects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41787e38 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. In your CSV file, add an Assigned User column, and enter each prospect’s Salesforce username.
    
    ![Spreadsheet with Assigned User column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_assigned_user_import.png)
2. During import, map your Assigned User column to the **Assign to User** field.

#### See Also

- [Importing Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_imports.htm&release=264.0.0&type=5 "You can import a CSV file of new prospects or perform a bulk update of existing prospects.")