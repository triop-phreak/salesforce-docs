---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54ffc0b18f7239a22d6fb267952e3321b980c2e3888d9d28162ed463192373be
title: Set Up Team Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_team_reports_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_team_reports_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3505de4baf1e2f4f80e89b5ee99444b75ec4407dbb8758bcf3892ad958d46154
description: Install and configure Team Reports for Sales Emails and Alerts to make them available to your users.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Team Reports

Install and configure Team Reports for Sales Emails and Alerts to make them available to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25749e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">To install packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">Download AppExchange Packages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">To share report folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25749e38 ">Manage Reports in Public Folders</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Install the Engage Reports package.
    1. [Download the Engage Reports package](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKY000000MZ9t).
    2. Click **Install for Admins Only**, and click **Install**.
    3. When the package finishes installing, click **Done**.
2. Assign permissions sets. For help with this step, see [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US).
    
    - Assign the Engage Reports (Connector User) permission set to your connector user. Customers with the Salesforce Connector v2 can skip this step, because it’s assigned by default.
    - Assign the Engage Reports (End User) permission set to all users that view and run Sales Emails and Alerts reports and all users that send campaigns with Sales Emails and Alerts.
    
    1. Go to the Engage Reports Permissions tab.
    2. Set the view to **Unassigned Users**.
    3. Assign permissions as needed.
3. Share the Engage Reports folder with any admins that need access to the reports.
    1. Go to Reports, and find Engage Reports.
    2. Hover over **Engage Reports**, and click the pin icon.
    3. Click **Share**, and select the appropriate sharing settings on the next page.
4. Add the Engage Team Reports tab to an app.