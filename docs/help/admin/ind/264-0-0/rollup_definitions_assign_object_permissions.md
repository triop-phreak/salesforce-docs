---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10daf569f9538f6ea25f01cf041e381c40c81c90ddf35166118a9cdab9dba041
title: Assign Object Permissions for Record Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_assign_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_assign_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3ed90795084e72999c3016dc3f348b8db1d35f40dc440434ed7616816ab26be
description: To view record rollup results, enable permissions for the Record object.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assign Object Permissions for Record Rollup Definitions

To view record rollup results, enable permissions for the Record object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1897e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1897e64 ">To assign object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1897e64 ">
              <p>Record Aggregation
                Access</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a profile.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_important.png)
    
    Important To set up record rollup definitions, the Integration User profile must be available in your org. For the Integration User profile, you must enable Read access for the Record Aggregation Result object and any other objects and fields used in the record rollup definition.
3. If you're using the enhanced profile user interface:
    1. Click **Object Settings**.
    2. In the Find Settings box, enter Record Aggregation Results, and then select **Record Aggregation Results**.
    3. Click **Edit**.
    4. In the Object Permissions section, enable **Read**.
    5. Save your changes.
    6. Next to Object Settings, click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/rollup_definitions/images/dropdown.png), and then select **System Permissions**.
    7. Click **Edit**.
    8. Select **View Setup and Configuration**.
    9. Save your changes.
4. If you're using the original profile user interface:
    1. Click **Edit**.
    2. In the Standard Object Permissions section, for Record Aggregation Results, select  **Read**.
    3. In the Administrative Permissions section, select **View Setup and Configuration**.
    4. Save your changes.
5. Repeat these steps for other profiles.