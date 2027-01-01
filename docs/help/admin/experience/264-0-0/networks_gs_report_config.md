---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4bd5e8ec7b805b6c60b24cdeeca13c4cb1fd438fe75c9b2fa682a1d8796f046
title: Configure Guided Setup Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_gs_report_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_gs_report_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd9875d31c1f98b878d2bdc63537a395c7b97bb319961cbeca1203ab4b4076ef
description: Additional configuration is required once you’ve installed your Guided Setup reports.
products:
  - Experiences
release: "264"
---
# Configure Guided Setup Reports

Additional configuration is required once you’ve installed your Guided Setup reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103372e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103372e70 ">To delete reports in My Personal Custom Reports folder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103372e70 ">Create and Customize Reports </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103372e70 ">To delete reports in public folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103372e70 ">Manage Public Reports</td>

          </tr>
        </tbody>
      </table>

Once you’ve installed reports from the Guided Setup, filter values must be added to some reports. Check the filters on your reports to ensure that they are set correctly.

1. From the App Launcher, find and open **Reports**.
2. Click **All Folders** and select the report folder.
3. Select the report you want to customize and click **Edit**.
4. Make any necessary changes and save.

If you want to remove any of the reports or folders from your organization, you must [manually delete them](https://help.salesforce.com/s/articleView?id=analytics.reports_delete.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Don’t forget to also [delete the custom report type](https://help.salesforce.com/s/articleView?id=xcloud.reports_manage_report_type.htm&type=5&language=en_US) for any reports that you decide to remove from your org.