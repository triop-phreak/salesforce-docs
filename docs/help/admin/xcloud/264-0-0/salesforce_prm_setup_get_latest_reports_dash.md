---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7cd1c6819794e30cf059fdebad036e24007b2a2d0f624371f9787334347a5c7
title: Get the Latest Partner Relationship Management Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_get_latest_reports_dash.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_get_latest_reports_dash.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d396483f2b0911257cb9c932862bdaee0f3414c654fb70400b9bfc64b169477f
description: If reports, dashboard widgets, or any analytics metrics are missing from your predesigned Partner Relationship Management (PRM) reports and dashboards, Salesforce admins can generate the most recently released versions manually.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Get the Latest Partner Relationship Management Reports and Dashboards

If reports, dashboard widgets, or any analytics metrics are missing from your predesigned Partner Relationship Management (PRM) reports and dashboards, Salesforce admins can generate the most recently released versions manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for channel managers in Salesforce Classic and Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. You must have at least one <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4728e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e68 ">To get the latest PRM dashboards: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e68 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
        </tbody>
      </table>

Every release, an automated process delivers the latest PRM report and dashboard improvements to your org. But if the release occurs before you configure setup on a particular feature, related analytics aren’t included. Rather than waiting for the next release’s automated process to deliver updated versions, you can get the latest reports and dashboard by generating them manually.

When you create the latest PRM reports and dashboards manually, a new version of each predesigned report and dashboard is added to your PRM analytics folders. Previously released versions of reports and dashboards are retained.

1. From Setup, in the Quick Find box, enter PRM, and then select **Channel Management**.
2. From the Get the Latest Reports and Dashboards section, click **Create**.
    
    Creating reports and dashboards sometimes takes a few minutes.
3. Go to your Reports and Dashboards folder and check the new versions to verify that any missing items are available.
    
    The new versions have the same name as the originals, but the version number is appended to the file name.

If you still don’t see the reports, dashboard widgets, or analytics metrics you were looking for, verify that you completed the setup properly for the related features. Correct any missed steps, and then try creating the latest reports and dashboards again. Or, open a case with Salesforce Customer Support.