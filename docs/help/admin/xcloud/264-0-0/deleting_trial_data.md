---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d570c0c5f7ad06fffe3d925c916eca20ba00f4ee043f01e76ed87270c45fda
title: Delete Trial Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/deleting_trial_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.deleting_trial_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34224aa1fc488b0afd4acc2961edb1ffc2fe0edb174ac451e53c652c73632918
description: When you sign up for Salesforce, your Salesforce org is initially populated with sample data. During your trial period, Salesforce admins can delete the sample data and all your org’s data by using the Delete All Data link.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Delete Trial Data

When you sign up for Salesforce, your Salesforce org is initially populated with sample data. During your trial period, Salesforce admins can delete the sample data and all your org’s data by using the Delete All Data link.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,<strong>Essentials</strong>, and <strong>Enterprise</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16403e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16403e70 ">To delete trial data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16403e70 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

The Delete All Data link is visible only when all these conditions are met.

- The user has the “Modify All Data” user permission.
- The org is in a trial state.
- The org doesn’t have portals enabled.
- The user isn’t a Partner Administrator, acting on another user’s behalf.

1. From Setup, enter Delete All Data in the Quick Find box, then select **Delete All Data**.
2. Enter the requested text stating that you understand that all data in your org will be deleted, including sample data and data that you entered. Your user and admin setup isn’t affected.
3. Click **Submit**.

If data storage limits prevent you from deleting all your trial data this way, use Mass Delete Records to delete your accounts. Then use Delete All Data to delete your remaining trial data.