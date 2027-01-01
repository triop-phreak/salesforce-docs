---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a6fb42147679067f92f40fb574bf58e9682257a2fde6c593f4cc891f45598a6
title: Delete User Data Captured by Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_user_data_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_data_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1405d6a57901efcb0057f15eac890f21f9cbb7177efc30558a202dedcdf6761b
description: Delete any data captured by Personalization from user interactions in channels.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Delete User Data Captured by Personalization

Delete any data captured by Personalization from user interactions in channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67108e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67108e38 ">To delete user data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67108e38 ">A role with User/Account Profile &gt; Delete permissions</td>

          </tr>
        </tbody>
      </table>

1. Select the production dataset associated with the individual that you want to delete.
2. On the main navigation, select **User Segments** | **All Users**.
3. Alternatively, if you know that the user is a member of a specific segment, select **User Segments** | **User Segments** and find the segment.
4. For filter by keyword, enter the individual’s user ID or email address until you locate the user record.
5. Select the user, and click **Delete User**.