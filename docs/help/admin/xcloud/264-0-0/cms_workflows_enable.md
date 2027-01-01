---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6a542d083b1f4cf309cb16c5b2a8d6aca6fb78bf32c45c5b76e1ced6aa408ab
title: Enable CMS Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_workflows_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28db13f4a19be27a4a960abf9a622af6e729c6409e2cb60f342a13689ed68eea
description: With workflows you can attach your approvals and other business processes directly to CMS content items. Access workflows from your content items and variants, and create a full audit trail that you can refer to later. Workflows and Approvals are automatically turned on in all CMS enhanced workspaces.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Enable CMS Workflows

With workflows you can attach your approvals and other business processes directly to CMS content items. Access workflows from your content items and variants, and create a full audit trail that you can refer to later. Workflows and Approvals are automatically turned on in all CMS enhanced workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5206e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5206e66 ">To create a workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5206e66 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5206e66 ">To execute a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5206e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

To turn Workflows and Approvals on or off:

1. Open the Digital Experiences app (previously named Salesforce CMS) from the App Launcher in Lightning Experience.
2. From the Digital Experiences Home tab, select an enhanced workspace.
3. Click ![settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png) and select **Workflows**.
4. On the Manage Workflow Status window, turn on Workflows and Approvals.
5. Find the individual flow that you want to enable and select the associated checkbox. The Basic Approval Request workflow is automatically turned on and assigned to all available content types.
6. For each workflow, select the content types where you want the workflow to appear and move them from the Available column to the Selected column.
7. Save your work.

Use workflows from the content detail pages of CMS content items. Create, edit, and access workflows from Flow Builder. The Basic Approval Workflow is prebuilt and available to use without configuration.