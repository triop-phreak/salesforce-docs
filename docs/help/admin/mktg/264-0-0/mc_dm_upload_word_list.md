---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3646aa4a5c12ac7cf83302c4a7c3378118cb7a6e5caca56855f304670476ef68
title: Upload a List of Restricted Words or Regular Expressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_upload_word_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_upload_word_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 365c63eb58049a14b8fd13e05fdf37da78c0000ae9fa20cdc92d06f9af60bf1f
description: You can upload a list of restricted words. Enter at least one restricted word manually to enable this option.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Upload a List of Restricted Words or Regular Expressions

You can upload a list of restricted words. Enter at least one restricted word manually to enable this option.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3350e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3350e38 ">To upload a list of restricted words or regular expressions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3350e38 ">Installed Package | DM Administrator License and Administrator permission (mcdm_15
              namespace).</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, from the App Launcher, find, and open **Distributed Marketing Administration**.
2. Navigate to the Compliance and Approvals section.
3. Enable restricted words.
4. Select **Advanced Setup**. The system opens the Distributed Marketing Restricted Words record.
5. Select **Related**.
6. Select the Distributed\_Marketing\_Restricted\_Words .csv file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note When you create a CSV file, be aware that the file can contain restricted words and regular expressions. Enter the list of words first, followed by this: ---BLOCKLIST\_SEPARATOR--- . Then list the regular expressions. Restricted words can be separated by a space or a new line. Each regular expression must be on a separate line.
7. Select **Upload New Version**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Distributed Marketing uses the latest version of the first created file on this record. Uploading a new CSV file doesn’t update the blocklist. Upload the file as a new version of the first created file.
8. Select your own CSV file (comma or new line separated files are supported). The new list of restricted words is used, and shows in the Compliance and Approvals section in Distributed Marketing Administration.