---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f701f98f43adfc77fb37dae058bb1cb27aad1d9a3f8de709284243d616e57b
title: Create a Draft Autolaunched Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_draft_an_approval_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_draft_an_approval_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30325bb9925dc4c2f41c69a5f6155b197b151c01716c2dc552a128a9fbde31de
description: Use a wizard to create a draft autolaunched flow approval process from the Approvals app. Your draft flow can contain up to 3 stages,
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Draft Autolaunched Flow Approval Process

Use a wizard to create a draft autolaunched flow approval process from the Approvals app. Your draft flow can contain up to 3 stages,

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d326610e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326610e61 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326610e61 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Approval Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. In the Approvals app, click **Create Flow Approval Process**.
    
    The Get Started with Flow Approval Processes window opens.
4. From Get Started with Flow Approval Processes, click **Use a Wizard**.
5. In the Create Flow Approval Process window, enter a label and an API name for your autolaunched flow approval process.
6. Under Number of approval levels, select the number of levels for your flow approval process. You can add up to 3 levels with the wizard.
7. Final actions run after an approval submission is approved or rejected. To add final actions to your flow approval process, under Add final actions, select **Yes**.
8. A Recall path runs after someone recalls an approval submission. The path can contain 1 stage and only background steps. To add a recall path to your flow approval process, select **Yes**.
9. Click **Done**.
    
    The draft autolaunched flow approval process opens in Flow Builder.
10. Configure the draft autolaunched flow approval process elements and resources.
11. Save your work.

After you complete your flow approval process, test it to make sure that it’s working as you expect.

Add the Orchestration Work Guide component to the record page layout for the object with approvals managed by the flow approval process.

Activate your flow approval process.

Add a way for users to submit records for approval by using your flow approval process. See [Make Autolaunched Flow Approval Processes Available to Users](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5 "Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.").