---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e3907639cddd5fb4a9cd1780b728123f7f8af0bd70e9f05af06d86e6591dbcf
title: Add Orchestrator Work Item List Object Page to Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_add_orchestration_work_item_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_orchestration_work_item_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f979c9ce7720db9f03caf52b72d071c2c18129bfd76071cf8c1cce9c58a2d01
description: Extend orchestration work access to external users through your Experience Cloud site. Credentialed visitors can view and manage their assigned work items just like internal users.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add Orchestrator Work Item List Object Page to Experience Cloud

Extend orchestration work access to external users through your Experience Cloud site. Credentialed visitors can view and manage their assigned work items just like internal users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191790e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">To run a flow in an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191790e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, select **Pages** | **New Page**.
2. Select **Object Pages**.
3. In the New Object Pages dialog box, enter work item in the Search box.
4. Select **Orchestration Work Item**, and click **Create**.
5. In the dialog box, click **Create**.
6. Select **Pages** | **Orchestration Work Item List**.
7. Preview and publish your site.