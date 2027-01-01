---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 061cf8c0173297aa4f43531b00f06a07bb43fd95a6a4adff1b97ccbe040d203e
title: Define Orchestration Plan Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_define_orchestration_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_define_orchestration_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d29cea15774dd9e7e6110baa9a6039f99ed12c4f0664abb50084208901184c
description: Create and organize fulfillment steps, their dependencies, and fulfillment processes in fulfillment workspaces.
products:
  - Revenue Cloud
release: "264"
---
# Define Orchestration Plan Components

Create and organize fulfillment steps, their dependencies, and fulfillment processes in fulfillment workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23301e61">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23301e61 ">To create and manage fulfillment workspaces:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23301e61 ">
            <p>Fulfillment Designer </p>
            <p>OR</p>
            <p style="margin-bottom:0;">DRO Admin User</p>
          </td>

        </tr>
      </tbody>
    </table>

Manage your orchestration plans using fulfillment workspaces. The fulfillment workspace is a graphical representation of all the fulfillment tasks, organized into a timeline.

Within the workspace, organize your fulfillment workstreams using fulfillment step groups. Then, define each tasks, process, or milestone using fulfillment steps within the step groups.

Fulfillment step groups represent workstreams and fulfillment steps represent unique actions within those workstreams. Here's a diagram of showing how these elements are used in a workspace:

![A diagram representing a sample fulfillment workspace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_fulfillment_plan_diagram.png)

To get started with your orchestration plan, follow these instructions:

- **[Create a Fulfillment Workspace](https://help.salesforce.com/s/articleView?id=ind.dro_create_a_fulfillment_workspace.htm&release=264.0.0&type=5)**  
    To get started, create a fulfillment workspace. You can then add fulfillment groups and steps to the workspace.
- **[Clone a Fulfillment Workspace](https://help.salesforce.com/s/articleView?id=ind.dro_clone_a_fulfillment_workspace.htm&release=264.0.0&type=5)**  
    Copy a fulfillment workspace and its supported design-time records to create a starting point for a new orchestration design. Changes to the cloned workspace don’t affect the source workspace.
- **[Create a Fulfillment Step Definition Group](https://help.salesforce.com/s/articleView?id=ind.dro_create_a_fulfillment_step_definition_group.htm&release=264.0.0&type=5)**  
    Create logical, reusable groups of fulfillment step definitions directly from a fulfillment workspace.
- **[Define a Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_define_a_fulfillment_step.htm&release=264.0.0&type=5)**  
    After you create a fulfillment step definition group in the workspace, add a fulfillment step definition to it. When an order is submitted, Dynamic Revenue Orchestrator (DRO) creates a fulfillment step in the Orchestration Plan for the order based on this definition.