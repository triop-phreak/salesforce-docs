---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b595f18bb88588abcf67226a82f18c4480dc0af70e11f8d2324ee27dc10d9f7e
title: Set Up Meeting Concierge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_meeting_concierge_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07fa59393be5bc804fc0da773e5aa8dc8545729ff68abed95306af1bf18d1851
description: Assign permissions, set up Einstein Generative AI, and configure your calendar sync. Optionally, create Prompt Templates and Action Plan Templates to customize Meeting Concierge to your business needs.
products:
  - Financial Services
release: "264"
---
# Set Up Meeting Concierge

Assign permissions, set up Einstein Generative AI, and configure your calendar sync. Optionally, create Prompt Templates and Action Plan Templates to customize Meeting Concierge to your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d91774e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">To use Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">
              <p>Financial Services Cloud Foundations</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC
                Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">To set up Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">
              <p style="margin-bottom:0;">Action Plans</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">To set up Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91774e68 ">
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important If your org uses the Financial Services Cloud managed package, some setup steps and available resources differ. See [Set Up Meeting Concierge (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_setup.htm&release=264.0.0&type=5 "If your org uses the Financial Services Cloud managed package version 67.0 or later, complete these steps to set up Meeting Concierge.").

Meeting Concierge cards use Prompt Templates, reusable structured instructions built in Prompt Builder that guide AI responses for a specific business task, and Action Plan Templates, which define the tasks and other items needed to complete a business process. You can use the preconfigured Prompt Templates and Action Plan Templates included with Meeting Concierge, or create your own to meet your business needs. Einstein Activity Capture captures or syncs email and event data from the connected Microsoft or Google account and stores it in Salesforce. When a user sends a calendar invite, Einstein Activity Capture creates an Event in Salesforce. Meeting Concierge creates a Meeting Playbook when the Event gets created.

Before you set up Meeting Concierge, complete these steps.

1. Assign Meeting Concierge and Financial Services permissions.
2. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
3. [Set Up Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_setup.htm&language=en_US). In Sharing Settings, set the default access for Action Plans to Private and Action Plan Templates to Public Read Only. See [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&language=en_US).
4. [Set Up Einstein Activity Capture for your team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
5. [Configure User Permissions for Unmetered Licenses](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US). Assign the Unmetered User Based AI Permission Set License to users to prevent metered credit consumption. Manually create and assign the permission set to ensure accurate usage and billing behavior.
6. [Enable and Configure Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&language=en_US).
    
    Person Accounts are required only for the Annual Review template. This template uses a flow that checks for Person Accounts when creating a Meeting Playbook from a calendar event to match the event to the correct client record.
7. Turn on Edit Events, Edit Tasks, and Run Flows permissions. See [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&language=en_US).
    
    In Setup, find and select Profile, and then select a profile. In System Permissions, turn on Edit Events and Edit Tasks. In App Permissions, turn on Run Flows.
8. Install the required components for your data model.
    
    The Meeting Concierge setup page shows banners when required components aren't installed. If you’re using the FSC Managed Package, don’t resolve the warning by turning on the Core Financial Account data model. It can't be disabled once turned on.
    
    Core data model: Click Go to Data Kit Setup to install the FSC Agentic Advisor Data Kit.
    
    Package data model: Click Go to Github to install the FSC Agentic Advisor Managed Package.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&language=en_US)
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&language=en_US)
- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)
- [Transform the Individual Data Model to Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_person_accounts.htm&language=en_US)
- [Customize Your Data View](https://help.salesforce.com/s/articleView?id=xcloud.listviews_parent.htm&language=en_US)

## Set Up Meeting Concierge for Financial Account Management Standard Objects

If your org uses the Financial Account Management Standard Objects, then complete these setup steps.

1. [Enable Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.collections_compliance_prerequisites.htm&type=5&language=en_US)
2. [Set up Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries.htm&language=en_US).
    
    Meeting Concierge uses Interaction Summaries to help advisors manage client and partner interactions with structured note-taking and role-based data sharing.
3. To sync your calendar with Meeting Concierge, turn on Einstein Activity Capture and set up the Meeting Concierge: Create Meeting from Event flow.
    1. Set up [Einstein Activity Capture for your team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
    2. In Setup, find and select **Flow**.
    3. Select the **Meeting Concierge: Create Meeting from Event** flow.
    4. Clone the flow and customize it to meet your business needs.
    5. Activate and save the flow.
4. Create Document Type picklist values.
    
    The Document Type picklist field tells the summarizer what type of document is uploaded (example: tax, statement, plan) so it extracts the right information. The field is available on the Meeting Playbook Stage Content Document object when the first document is uploaded to a playbook. Upload a file first, then configure the field.
    
    In Object Manager, find and select Meeting Playbook Stage Content Document object. Edit the Document Type field and add picklist values (example: tax, statement, plan). See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US).
5. Create a Prompt Template.
    
    If you create Prompt Templates, use a prompt template type that relates it to a Meeting Concierge card: Client Summary, Prep Brief, In-Session, Post Meeting, Meeting Center Action Items, or Document Summary. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&language=en_US).
6. Create an Action Plan Template.
    
    If you create Action Plan Templates, use the target object Meeting Playbook Stage. See [Create Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_action_plan_templates.htm&language=en_US).
7. Update the Agentforce Meeting Concierge home page list view to My Meetings.
    1. From App Launcher, find and select **Agentforce Meeting Concierge**, and then select **Home**.
    2. Edit the page and update the list view to **My Meetings**.
    3. Save your changes.
8. Show upcoming meetings for an account by adding the Upcoming Meetings component to the Account record page.
    1. From App Launcher, find and select **Agentforce Meeting Concierge**, and then select **Account**.
    2. Edit the page and add the Upcoming Meetings component.
    3. Save your changes.

## Set Up Meeting Concierge (Managed Package)

If your org uses the Financial Services Cloud managed package version 67.0 or later, complete these steps to set up Meeting Concierge.

1. Set up the Meeting Concierge: Create Meeting from Event FSC Package flow.
    
    This flow scans calendar events and creates meeting playbook records for matching meeting definitions.
    
    1. In Setup, find and select **Flow**.
    2. Select the **Meeting Concierge: Create Meeting from Event FSC Package** flow.
    3. Clone the flow and customize it to meet your business needs.
    4. Activate and save the flow.
2. In Object Manager, add picklist values to the Document Type field on the Meeting Playbook object. See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US).
    
    For example, add Bank Documents and Research Documents.
3. Create a Prompt Template.
    
    If you create Prompt Templates, use a prompt template type that relates it to a Meeting Concierge card: Client Summary, Prep Brief, In-Session, Post Meeting, Meeting Center Action Items, or Document Summary. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&language=en_US).
4. Create an Action Plan Template with the target object Meeting Playbook Stage. See [Create Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_action_plan_templates.htm&language=en_US).
5. Update the Agentforce Meeting Concierge home page list view to My Meetings.
    1. From App Launcher, find and select **Agentforce Meeting Concierge**, and then select **Home**.
    2. Edit the page and update the list view to **My Meetings**.
    3. Save your changes.
6. Show upcoming meetings for an account by adding the Upcoming Meetings component to the Account record page.
    1. From App Launcher, find and select **Agentforce Meeting Concierge**, and then select **Account**.
    2. Edit the page and add the Upcoming Meetings component.
    3. Save your changes.
7. [Enable and Configure Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&language=en_US).
8. Install and activate the preconfigured playbook definitions from the Git repository.
    
    1. Download the Git repository from `https://github.com/salesforce/next-gen-wealth`.
    2. Follow the instructions in README.md to install the playbook definitions by using Salesforce CLI.
    3. In Setup, find and select **Action Plan Template Settings**.
    4. Find **Annual Review Pre Meeting Template**, right-click, and select **Deploy**.
    5. Find **Annual Review Post Meeting Template**, right-click, and select **Deploy**.
    6. In Setup, find and select **Agentforce Meeting Concierge**.
    7. Find **Annual Review FSC Package**, click the dropdown, and select **Edit**.
    8. Navigate through each step of the wizard. Assign action plan templates if needed.
    9. Activate the playbook and save.
    
    The playbook definition ships as inactive. You must edit and activate it before advisors can use it.

To create additional playbooks from scratch, see [Configure a Meeting Concierge Playbook from Scratch](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&release=264.0.0&type=5 "Build a playbook from scratch by defining your own stages, configuring components, and customizing the details to fit your business needs.").