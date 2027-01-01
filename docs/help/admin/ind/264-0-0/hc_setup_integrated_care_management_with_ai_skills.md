---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0fe018c4d0bbca7322eb646b82a5590ff6556bec9ecd69e31632523dd081b51
title: Set Up Integrated Care Management with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_integrated_care_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_integrated_care_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b9c160d79b30e3139ea918c71d98523ffcb50cb9e0ec216193b3f591617ed4
description: Configure Integrated Care Management through a conversational, agent-guided experience instead of completing each Setup page manually. Working with a supported AI coding assistant, an administrator describes the goal in natural language. The workflow validates prerequisites and licensing, requests approval before assigning permission sets or making significant changes, enables supported features, configures the account record page, and identifies remaining manual steps. The result is an org that care coordinators can use to manage assessments, care plans, care tasks, care goals, and care gaps.
products:
  - Health
release: "264"
---
# Set Up Integrated Care Management with AI Skills

Configure Integrated Care Management through a conversational, agent-guided experience instead of completing each Setup page manually. Working with a supported AI coding assistant, an administrator describes the goal in natural language. The workflow validates prerequisites and licensing, requests approval before assigning permission sets or making significant changes, enables supported features, configures the account record page, and identifies remaining manual steps. The result is an org that care coordinators can use to manage assessments, care plans, care tasks, care goals, and care gaps.

Reduce Integrated Care Management setup complexity by letting administrators configure a connected org conversationally. The assistant establishes Discovery Framework, Enhanced Care Plans, Integrated Care Management settings, automatic sharing, Care Gap Detection, and the required Lightning record page components. When the org has the required licenses, the same workflow can also configure AI-powered assessment features, Milliman Care Guidelines, and external assessments.

For the setup steps, see [Configure Integrated Care Management Using AI Skills](https://help.salesforce.com/s/articleView?id=ind.hc_configure_integrated_care_management_with_ai_skills.htm&release=264.0.0&type=5 "Use these steps to set up Integrated Care Management with a supported AI coding assistant and Salesforce CLI. Review each summary, and confirm permission-set assignments and significant settings before the assistant continues.").

## Scenario

Maya is a Salesforce admin at Bloom Health Services, a healthcare organization. Her team is preparing a Salesforce org for care coordination, and she needs to configure Integrated Care Management so that care coordinators can assess patients, manage care plans, assign goals and tasks, and identify potential gaps in care.

Setting up Integrated Care Management manually requires Maya to work across multiple Setup pages, verify licenses and prerequisites, identify and assign permission sets, enable settings in dependency order, and configure an account Lightning record page. Some capabilities depend on earlier changes, and optional capabilities can require additional licenses or guided configuration.

Maya asks a supported AI coding assistant to set up Integrated Care Management in the connected org. The assistant validates the org, identifies missing requirements, and asks Maya to approve permission assignments and significant settings. It then configures supported capabilities in dependency order and provides instructions for tasks that Maya must complete in Salesforce Setup.

Maya receives a consolidated setup report and opens a person account to verify that the assessment, care plan, care gap, and patient information components are available. Care coordinators can assess patients, manage care plans, assign goals and tasks, and identify potential care gaps. Completion time varies based on the org’s licenses, authentication requirements, and optional configuration.

## Requirements

**Products and Features**

- Health Cloud or Life Sciences Cloud
- Integrated Care Management
- Discovery Framework
- Action Plans and Enhanced Care Plans
- Automatic sharing for goal assignment records and care task records
- Care Gap Detection
- Lightning App Builder
- Connected Headless 360 MCP server

**Optional:** Einstein generative AI, Context Service, Agentforce for Health Cloud, Unmetered User Based AI, Milliman Care Guidelines, and Experience Cloud

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Turning on Care Gap Detection doesn’t create or display care gaps by itself. Configure Clinical Measures for your organization’s clinical protocols after core setup. Enabling Person Accounts is permanent and can’t be reversed. Complete that change during Health Cloud Basic Setup.

**Permissions**

Use a Salesforce admin account that can customize applications, view and modify Setup, manage profiles and permission sets, assign permission sets, and manage data.

The assistant validates and proposes permission sets associated with Action Plans, Care Plans, Health Cloud, Discovery Framework, Assessment Envelope, Context Service Runtime, Prompt Template Manager, Prompt Template User, Unmetered User Based AI, generative AI assessment features, and Experience Cloud access. It assigns only the permission sets that you approve.

Don’t assign administrative permission sets, such as Context Service Admin, to standard users. Permission sets don’t provide product licenses or org-level entitlements. Contact Salesforce if the assistant identifies a missing license.

**Editions**

This setup supports Enterprise Edition and Unlimited Edition when the required Health Cloud or Life Sciences Cloud licenses and add-ons are present. Verify required licenses before using a sandbox, trial org, Developer Edition org, or Trailhead org.

**Prerequisites**

- Salesforce admin access to the target org
- Enterprise Edition or Unlimited Edition
- Health Cloud or Life Sciences Cloud licensing that supports Integrated Care Management
- Completed Health Cloud Basic Setup
- Person Accounts, and Contacts to Multiple Accounts, enabled
- Permission set licenses for Action Plans, Care Plans, Discovery Framework, and assessments
- Salesforce CLI authenticated to the target org
- A supported AI coding assistant
- Required licenses for any optional capabilities you plan to configure

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Health Cloud Basic Setup is a hard prerequisite. This workflow doesn’t enable Person Accounts or Contacts to Multiple Accounts. If they aren’t enabled, the skill reports the gap and stops. The skill supports both new and existing configurations. Use it to configure the complete experience, add specific features, or finish an incomplete setup. It checks the org’s current configuration and applies only the requested changes.

**Suggested Technology & Experience**

Both Claude Code and Agentforce Vibes have been tested end to end for this use case. Either can run the complete path. The agent drives the org through Salesforce CLI.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e190">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e197">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e204">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e211">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e190 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e197 ">Authenticates the org, reads configuration, and deploys supported
              metadata.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e204 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e211 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e190 ">Claude Code</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e197 ">Runs Salesforce Skills and CLI commands from a Salesforce DX
              project.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e204 ">Available from Anthropic</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e211 ">Use it or another supported assistant</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e190 ">Agentforce Vibes</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e197 ">Alternative assistant with public Salesforce Skills
              preloaded.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e204 ">Depends on Salesforce entitlements</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e211 ">Alternative</td>

          </tr>
        </tbody>
      </table>

## Available AI Recipes

During setup, the agent configures Integrated Care Management in dependency order. Permission sets aren’t assigned until you confirm them. To run only one part, ask for that goal specifically.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e292">
              <p style="margin-bottom:0;"><strong>Recipe</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99727e299">
              <p style="margin-bottom:0;"><strong>What the recipe does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Set up Integrated Care Management</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">Validates prerequisites and licenses, assigns confirmed
              permission sets, turns on Discovery Framework and core care
              management, adds account page components, and configures licensed
              optional capabilities.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Check whether an org is ready</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">Checks edition, Health Cloud or Life Sciences Cloud licensing,
              Health Cloud Basic Setup, Person Accounts, Contacts to Multiple
              Accounts, and related permission set licenses. Reports optional
              add-ons as present or unavailable.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Configure core care management</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">Turns on Discovery Framework, Enhanced Care Plans, Integrated Care
              Management, automatic sharing, and Care Gap Detection, and adds the
              assessment, care plan, care gap, and Patient Card components.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Set up AI assessment recommendations</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">When Agentforce licenses are present, turns on suggested
              assessments and unified assessment search, then guides the remaining
              prompt template and flow steps.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Connect Milliman Care Guidelines</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">Turns on the Milliman Care Guidelines setting, creates the
              credential and integration structure, and guides the endpoint, sync,
              and Assessment Finder steps. Don’t paste Client IDs, hash keys, or
              endpoints into a prompt.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Set up suggested assessment responses</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">When Agentforce licenses are present, turns on suggested
              responses and guides the Discovery Framework data-source
              bindings.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Set up external assessments</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">When Experience Cloud community licenses are present, creates a
              patient site, places the External User Assessments component, and
              guides the remaining site settings.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e292 ">Set up assessment summaries</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d99727e299 ">When Agentforce licenses are present, turns on generative AI
              assessment summaries and guides the prompt template selection.</td>

          </tr>
        </tbody>
      </table>

## Set Up the Tools

**Install Claude Code**

Follow the instructions in Install Claude Code.

Verify the installation:

```
claude --version
```

**Install Salesforce CLI**

Follow the Salesforce CLI installation instructions.

If Salesforce CLI is already installed, update it:

```
sf update
```

**Connect to Headless 360 server**

To use the AI agent, connect to the Headless 360 Model Context Protocol (MCP) server. For step-by-step instructions, see the Connecting an MCP Client guide.

## Agentic Tips

- **Recommended prompts:** Start by describing the goal in natural language. Example administrator utterances include “Set up Integrated Care Management in my connected org,” “Configure ICM,” “Enable care management,” “Help me configure care plans,” “Enable care management workflows,” or “Configure patient care management.” To assess readiness without changes, ask the assistant to validate ICM prerequisites. To run one part, name the capability, such as Care Gap Detection or Milliman Care Guidelines.
- **Interaction pattern:** Ask the assistant to set up Integrated Care Management, and let it validate the org first. The intended flow is:
    - Validate prerequisites and licenses
    - Assign only the permission sets that you confirm
    - Turn on Discovery Framework and core care-management settings
    - Add the assessment, care plan, care gap, and Patient Card components
    - Configure licensed optional capabilities and list the remaining Setup steps
- **Approvals:** Review each summary and confirm each change before continuing. Permission sets and significant settings require confirmation. If a required step fails, the skill stops before it starts dependent configuration and explains how to resolve the failure. If a licensed optional capability isn’t available, the skill reports the missing license and continues with the remaining setup.
- **Context to provide:** Verify the org alias, username, instance URL, and org ID before approving changes. Provide the intended users, optional features, and relevant business constraints. Never provide passwords, tokens, Milliman Client IDs, hash keys, or endpoints in a prompt.
- **Verification:** After setup, open a person account and confirm that the Assessments tab, Assessment Finder, care plan, care gap, and patient information components appear. Review the summary for prerequisite results, confirmed permission sets, enabled settings, optional-capability results, and guided Setup steps that remain. If the workflow is interrupted, ask the assistant to inspect the org and resume from its current state.

## Design Considerations

- This solution assumes Health Cloud Basic Setup is complete, including Person Accounts and Contacts to Multiple Accounts. The Integrated Care Management skill doesn’t enable those settings.
- Discovery Framework is turned on before Integrated Care Management. Enhanced Care Plans is turned on first because it provisions the console that later settings depend on. Version-Aware Historical View for Internal Assessments is turned on after Integrated Care Management.
- The skill adds a Care Plan, Care Gap, and Assessments tab to the account Lightning record page, adds the Patient Card, and activates the page as the org-default desktop account record page. The Assessments tab appears on a person account. An empty org with no person account records doesn’t show the tab.
- Agentforce Question Generation remains a guided Setup step. After Einstein generative AI is on, turn it on from the Discovery Framework General Settings page.
- AI assessment features require Agentforce for Health Cloud, Unmetered User Based AI, and eligible credits. Missing Agentforce, Milliman, or Experience Cloud licenses don’t block core care management.
- External assessments require Customer Community or Customer Community Plus seats and Health Cloud for Experience Cloud Sites. Digital Experiences and External User Assessments can be one-way changes. Site member additions aren’t easily reversed.
- Care Gap Detection requires separately configured Clinical Measures before care gaps appear in the UI.
- **Scope boundary:** Don’t use this solution for Assessment Scoring, Clinical Measures configuration, the PGI Library, Care Plan templates, or service web crawling.
- **Limits and Known Limitations:**
    - Person Accounts can’t be turned off after they’re enabled.
    - Some AI assessment settings, prompt templates, picklist values, and flows remain manual Setup steps. The assistant names those steps and waits for you to complete them.
    - Milliman endpoint URL, Client ID, and hash key are entered in Named Credentials, not in the chat.
    - If the Show Gen AI Suggestions button doesn’t appear after the settings are on and the flow is active, ask Salesforce Support to confirm the Salesforce-managed release setting for this feature.

- **[Configure Integrated Care Management Using AI Skills](https://help.salesforce.com/s/articleView?id=ind.hc_configure_integrated_care_management_with_ai_skills.htm&release=264.0.0&type=5)**  
    Use these steps to set up Integrated Care Management with a supported AI coding assistant and Salesforce CLI. Review each summary, and confirm permission-set assignments and significant settings before the assistant continues.