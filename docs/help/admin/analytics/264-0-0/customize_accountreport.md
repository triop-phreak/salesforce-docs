---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2a73dd823520735b7125e600939edcd02b6bdc7e39c670a313b6b0217f09b74
title: Enable the Account Owner Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/customize_accountreport.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.customize_accountreport.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d836115ca6d040e84c510b10b4039f6eee3219df0cb8fa3e0bd95602acefc9
description: The Account Owner report lists all accounts and who owns them.
products:
  - Cross Cloud
release: "264"
---
# Enable the Account Owner Report

The Account Owner report lists all accounts and who owns them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19293e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19293e75 ">To show or hide account owner report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19293e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Organizations that have their organization-wide sharing access level set to Private for accounts may want to restrict users from running the Account Owner report.

To show or hide this report:

1. From Setup, enter Account Owner Report in the Quick Find box, then select **Account Owner Report**. This option is available only in organizations that have a private account sharing model.
2. Select the checkbox to allow all users to run this report. If you leave the box unchecked, only administrators and users with the “View All Data” permission can run this report.
3. Click **Save**.