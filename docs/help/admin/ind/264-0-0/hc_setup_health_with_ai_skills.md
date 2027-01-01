---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20afc865f2fc7293489fb2ac1c27e92079a16e7c32dccb5db1de32df0374bbd4
title: Set Up Health with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_health_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_health_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be148a1ad66cd344cdbb405a0677dd4501c31705adf3b70d56c60076b775d69a
description: Configure a new Salesforce org for Health Cloud through a conversational, agent-led experience instead of manual navigation and documentation-driven setup. Working with Claude, an administrator describes the goal in natural language, and the headless workflow validates prerequisites and licensing, automates Health Cloud Basic Setup, enables the foundational Health Cloud capabilities that downstream features depend on, verifies that setup completed successfully, and adds the Patient Card and Timeline components. The result is a foundation-ready org built with fewer manual steps.
products:
  - Health
release: "264"
---
# Set Up Health with AI Skills

Configure a new Salesforce org for Health Cloud through a conversational, agent-led experience instead of manual navigation and documentation-driven setup. Working with Claude, an administrator describes the goal in natural language, and the headless workflow validates prerequisites and licensing, automates Health Cloud Basic Setup, enables the foundational Health Cloud capabilities that downstream features depend on, verifies that setup completed successfully, and adds the Patient Card and Timeline components. The result is a foundation-ready org built with fewer manual steps.

Reduce Health Cloud setup complexity and accelerate time to value by letting administrators configure a foundation-ready new org conversationally with Claude, replacing manual setup with an automated, verified workflow.

## Scenario

Maya is a Salesforce admin at Cedar Valley Health, a regional healthcare provider. Her company has a new Salesforce org and wants to use Health Cloud for patient management, but Maya hasn’t configured Health Cloud before. Setting up Health Cloud manually requires Maya to navigate multiple Setup pages and follow detailed documentation in the correct order. The process is time-consuming and creates a risk of missing or incorrectly configuring a prerequisite. Maya asks Claude in natural language to set up a Health Cloud. The headless workflow validates prerequisites and licenses, configures the foundational Health Cloud capabilities that downstream features depend on, verifies the configuration, and adds the Patient Card and Timeline components.

Cedar Valley Health has a foundation-ready Health Cloud org with the Patient Card and Timeline components configured. Maya completes fewer manual steps, and the organization can begin building its patient-management experience.

## Requirements

**Products and Features**

- Health Cloud
- Data Cloud
- Einstein for Health Cloud
- Disease Surveillance
- Context Service
- Consent Management
- OmniStudio
- Person Accounts
- Lightning Experience
- Patient Card and Timeline
- Connected Headless 360 MCP server

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

**Optional:** Digital Experiences and an Experience Cloud site

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Enabling Digital Experiences doesn’t create an Experience Cloud site. Create the site separately after setup. Consent Management is required for a complete HIPAA-oriented configuration. If you skip it, the assistant reports the setup as incomplete.

**Permissions**

Use a Salesforce admin account that can customize applications, view and modify Setup, manage profiles and permission sets, assign permission sets, and manage data.

The assistant can assign the OmniStudio and Data Cloud administrative permission sets required to complete setup. Review and approve permission-set assignments before the assistant makes changes.

Permission sets don’t provide product licenses or org-level entitlements. Contact Salesforce if the assistant identifies a missing Health Cloud, Data Cloud, or advanced-capability entitlement.

**Editions**

This setup supports Enterprise Edition and Unlimited Edition with the required Health Cloud and Data Cloud licenses and entitlements.

A Life Sciences Cloud license alone doesn’t satisfy the Health Cloud license requirement.

**Prerequisites**

- A new Salesforce org with no existing Service Cloud configuration
- Enterprise Edition or Unlimited Edition
- A provisioned Health Cloud license
- A provisioned Data Cloud license
- Lightning Experience enabled
- Salesforce admin access to the target org
- Salesforce CLI authenticated to the target org
- A supported AI coding assistant
- The required entitlements for advanced Health Cloud capabilities

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This workflow is designed for new Health Cloud implementations. An org with an existing Service Cloud configuration requires a migration plan and isn’t supported by this setup workflow.

**Suggested Technology & Experience**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e183">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e190">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e197">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e204">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e183 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e190 ">Authenticates the org, reads configuration, and deploys supported
              metadata.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e197 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e204 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e183 ">Claude Code</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e190 ">Runs Salesforce Skills and CLI commands from a Salesforce DX
              project.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e197 ">Available from Anthropic</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e204 ">Use it or another supported assistant</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e183 ">Agentforce Vibes</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e190 ">Alternative assistant with public Salesforce Skills
              preloaded.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e197 ">Depends on Salesforce entitlements</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e204 ">Alternative</td>

          </tr>
        </tbody>
      </table>

## Available AI Recipes

During initial setup, the agent enables and configures the Health Cloud setup foundation in dependency order:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e285">
              <p style="margin-bottom:0;"><strong>Recipe</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43084e292">
              <p style="margin-bottom:0;"><strong>What the recipe does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e285 ">Set up Health in a new org</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e292 ">Validates prerequisites and licensing, completes basic setup,
              enables foundational Health capabilities, adds patient components,
              and verifies the setup.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e285 ">Check whether an org is ready</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e292 ">Checks the prerequisites and licensing required for the Health
              foundation and identifies issues to resolve.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e285 ">Configure the Health foundation</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d43084e292 ">Completes Health Cloud Basic Setup and adds the Patient Card and
              Timeline components required by this setup path.</td>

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

- **Recommended prompts:** Start by describing the goal in natural language. Example administrator utterances from the steel thread include "Set up Health Cloud," "Configure health cloud," "Enable basic HealthCloud setup," "Prepare my org for Health Cloud," "Help me configure patient management," "Configure Health Cloud and all optional capabilities" or "Configure Health Cloud and all advanced capabilities".
- **Interaction pattern:** Ask Claude to set up Health Cloud, and let it validate the org first. The intended flow is:
    - Validate prerequisites and licensing
    - Automate Health Cloud Basic Setup
    - Enable the foundational capabilities downstream features depend on
    - Verify that setup completed successfully
    - Add the Patient Card and Timeline components. Depending on the org's capabilities, the setup runs as a guided (manual) path or an automated path
- **Approvals:** Before proceeding, confirm the setup with the admin and note that Person Accounts enablement is permanent and cannot be reversed, so confirm that's intended before the workflow enables it. OmniStudio is enabled automatically once Health Cloud is installed.
- **Context to provide:** An authenticated admin session for the target org, which is a brand-new org (a 0→1 setup) with the necessary licenses already provisioned. Never paste credentials into a prompt.
- **Verification:** The workflow verifies that setup completed successfully before finishing.

## Design Considerations

- Health Cloud Basic Setup is the foundation that enables downstream Health Cloud capabilities. For example, Integrated Care Management, Intelligent Appointment Management, Provider Search, Behavioral Health, [Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_skills.htm&release=264.0.0&type=5 "Prepare a Salesforce org to coordinate care delivered in patients' homes through a conversation with an AI coding assistant. Describe your business needs, and the assistant selects the recipes that check prerequisites, enable Home Health, and prepare experiences for care teams and patients."), and Utilization Management. Complete this setup before configuring those features.
- Person Accounts enablement is permanent and cannot be reversed. Confirm this is intended before proceeding.
- OmniStudio is pre-enabled automatically once Health Cloud is installed.
- The setup path supports both a guided (manual) path and an automated path, depending on org capabilities.
- **Scope boundary:** This covers a brand-new org (0→1). Orgs with existing Service Cloud configuration are handled as a separate steel thread because of shared-object considerations.
- **Limits and Known Limitations:**
    - Person Accounts can’t be turned off after they’re enabled. The assistant requires explicit confirmation before enabling them.
    - Timeline can’t be turned off after it’s enabled. The assistant requires explicit confirmation before enabling it.
    - Digital Experiences can’t be turned off after it’s enabled. If you decline, the assistant skips this capability and continues.
    - Creating an Experience Cloud site is outside the scope of this workflow.
    - Some settings and artifacts appear asynchronously. The assistant waits and verifies the resulting configuration instead of relying on an immediate status response.
    - Patient Card and Timeline are configured for person accounts. They don’t appear on business account records.
    - A setup tile can remain unchecked after the corresponding capability is enabled successfully. The assistant verifies the underlying configuration rather than relying only on the tile status.
    - Missing advanced-capability entitlements block the affected setup. Contact Salesforce to correct org provisioning before continuing.