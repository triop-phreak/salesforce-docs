---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2c402616d500d1d831923456ba24dce70fbe6d43c59b383d2a4102b09657593
title: View the Administrative and User Permissions Report for Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/security_phc_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.security_phc_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20ca0415ce3b6880cd497d90204ec272475fea7eb54ac0a90da91eec0d65ce8d
description: User permissions are powerful, as they expand users' access to data. It's important to use caution when setting permissions for a profile. Use the Administrative and User Permissions report—one of the portal health check reports—to see portal profiles and their critical permission settings.
products:
  - Service Cloud
release: "264"
---
# View the Administrative and User Permissions Report for Portal Users

User permissions are powerful, as they expand users' access to data. It's important to use caution when setting permissions for a profile. Use the Administrative and User Permissions report—one of the portal health check reports—to see portal profiles and their critical permission settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38019e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38019e54 ">
              <span id="security_phc_admin__ToRunPHC"><a name="security_phc_admin__ToRunPHC"><!-- --></a>To view portal health check reports:</span>

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38019e54 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note This report doesn't show permissions granted through permission sets. Depending on your organization's settings, some permissions won’t appear in the report.

For each profile, the report lists the number of portal users assigned to it and the following permission settings:

- Delegated External User Administrator
- Send Email
- Convert Leads
- Edit Events
- Edit Opportunity Product Sales Price
- Edit Tasks
- Transfer Cases
- Portal Super User
- API Enabled
- Password Never Expires
- Create Libraries
- View Content in Portals
- Export Reports
- Run Reports

To view this report:

1. From Setup, enter Portal Health Check in the Quick Find box, then select **Portal Health Check**.
2. Click **Administrative and User Permissions**.

From the report page, you can:

- View a profile detail page by clicking the profile name.
- Show a filtered list of items by selecting a predefined view from the drop-down list.
- Return to the list of reports by clicking **Back to list: Portal Health Check Reports**.