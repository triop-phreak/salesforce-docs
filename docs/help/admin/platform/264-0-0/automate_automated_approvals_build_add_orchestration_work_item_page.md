---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0e777a0b0ad152f2d87c877fcc9b67cd84e05aeff0c67bc4464399a99d06c22
title: Add an Approval Work Item List Object Page to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_add_orchestration_work_item_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_orchestration_work_item_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e58c440f0f488771c37269a916341751b1c41cd09e34a562201c521438b8b30
description: Internal users can view and manage their assigned work from the Approvals app or the Approval Work Items list view. Add the Approval work item List object page to your Aura or LWR site so that credentialed site visitors can see and access their assigned approvals work items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add an Approval Work Item List Object Page to an Experience Cloud Site

Internal users can view and manage their assigned work from the Approvals app or the Approval Work Items list view. Add the Approval work item List object page to your Aura or LWR site so that credentialed site visitors can see and access their assigned approvals work items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54388e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">
              <ul>
                <li>Be a member of the site<p>AND</p>Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">
              <ul>
                <li>Be a member of the site<p>AND</p>Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">To run a flow in an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54388e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, select **Pages** | **New Page**.
2. Select **Object Pages**.
3. In the New Object Pages dialog box, enter approval work item in the Search box.
4. Select **Approval Work Item**, and click **Create**.
5. In the dialog box, click **Create**.
6. Select **Pages** | **Approval Work Item List**.
7. Preview and publish your site.