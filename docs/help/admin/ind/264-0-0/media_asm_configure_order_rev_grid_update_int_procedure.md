---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0fffe62890491b4308a4e616d186ea4971c61dda4764ad6b123b0a6ebdfc4f7
title: Update Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_order_rev_grid_update_int_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_update_int_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41d17bb27fbd4df9789feec5d913c57a2f65ef0635dd3ccd94cd5362ccaf35b4
description: To reflect the changes that you made to the decision matrix, update the sfiAds_FetchMediaPlanGridConfiguration integration procedure with the details that you added to the decision matrix.
products:
  - Media
release: "264"
---
# Update Integration Procedure

To reflect the changes that you made to the decision matrix, update the sfiAds\_FetchMediaPlanGridConfiguration integration procedure with the details that you added to the decision matrix.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68811e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68811e62 ">To update integration procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68811e62 ">
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Omnistudio Integration Procedure**.
2. In the list of integration procedures, find the FetchMediaPlanGridConfiguration integration procedure, and open its active version.
3. Under STRUCTURE, select Procedure Configuration, and in the Properties section, click Deactivate Version.
4. Under STRUCTURE, click SetGridInput.
5. In the Properties section, click Edit as JSON.
6. Based on the quote type, update the values in the relevant sections:
    1. For a new quote type, update NewQuoteGridInput.
    2. For a modified quote type, update ModifiedQuoteGridInput.
    3. For a revised quote type, update RevisedQuoteGridInput.
        
        For example, if a new row is added to the decision matrix with the action as Add, MediaType as Digital, PackageCode as NONE, and ProductCode as ABC, add the following values:
        
        ```json
        { "Action": "Change", 
        "MediaType": "Digital", 
        "PackageCode": "NONE",  
        "ProductCode": "ABC" }
        ```
7. Save your changes.