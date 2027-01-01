---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9d4f42bdcdcdc99551f2e3c27dbc0df887d46ede2407180b802008525c193a7
title: Set Up Referral Management with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_referral_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_referral_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 353b0f5bb45dfbccd62cb7e32b8d6064bb179134322f452b84d8cf827b55ab1d
description: Configure Referral Management through a conversation with an AI coding assistant. The assistant establishes the referral foundation, starting with internal referral management and adding automation and external intake when the required products, licenses, and integrations are available.
products:
  - Health
release: "264"
---
# Set Up Referral Management with AI Skills

Configure Referral Management through a conversation with an AI coding assistant. The assistant establishes the referral foundation, starting with internal referral management and adding automation and external intake when the required products, licenses, and integrations are available.

Referral Management configuration spans Clinical Service Requests, internal referral creation, lifecycle automation, external integrations, and guest referral intake. Use an AI coding assistant to configure the referral foundation, starting with internal referral management and adding automation and external intake when the required products, licenses, and integrations are available.

This solution establishes the foundation that referral coordinators use to create referrals, track them through defined stages, manage related cases, and coordinate the referral lifecycle. Additional configuration supports eligibility verification, prior authorization, predictive scoring, outreach, appointment synchronization, and referrals from external providers.

For the setup steps, see [Configure Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_configure_referral_management_with_ai_skills.htm&release=264.0.0&type=5 "Use a supported AI coding assistant to configure Clinical Service Requests, internal referral creation, lifecycle orchestration, and, when the required licenses are available, external referral intake.").

## Scenario

Maya is a Health Cloud admin at Cedar Valley Health, a fictional healthcare provider. Her organization has completed Health Cloud Basic Setup and wants referral coordinators to intake, triage, authorize, and schedule patient referrals.

- **The Problem:** Referral Management setup requires Maya to configure Clinical Service Requests, referral stages, actionable lists, referral creation, case automation, and lifecycle orchestration. Advanced capabilities introduce additional products, licenses, external integrations, and security configuration.
- **The Solution:** Maya asks an AI coding assistant to set up Referral Management. The assistant verifies the Health Cloud foundation, configures the internal referral workflow, and detects previously completed configuration to avoid duplicate work. Maya can then add eligibility verification, predictive scoring, outreach, appointment synchronization, and external intake when the required capabilities are available.
- **The Outcome:** Referral coordinators can create and track internal referrals, view actionable lists, create related cases automatically, and manage the referral lifecycle. With additional configuration, the organization can support intelligent automation and referrals from external providers.

## Requirements

**Core Referral Management**

The core internal workflow requires:

- Health Cloud with Health Cloud Basic Setup completed
- Person Accounts
- OmniStudio
- Health Cloud Foundation
- Clinical Service Request object
- Data Pipelines
- Actionable Segmentation
- Actionable Lists
- Flow Orchestration
- Optional but recommended: Provider Search
- Connected Headless 360 MCP server

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

Provider Search integrates the Create Referral action with provider search results. If Provider Search isn’t configured, coordinators can still create internal referrals by using the standalone Create Referral flow.

Data Pipelines and Actionable Segmentation are required for Actionable Lists.

**Management and Automation**

Eligibility, authorization, scoring, outreach, and synchronization can require:

- Business Rules Engine
- Action Plans
- MuleSoft FHIR integration
- MuleSoft Direct access
- An external electronic health record system
- Data 360
- Health Cloud Scoring Data Kit
- Marketing Cloud Next Growth Edition or Advanced Edition
- Agentforce Voice
- Identity and Access Management

Eligibility & Benefits Verification connects to an external electronic health record system through MuleSoft Generic FHIR Client and the GFCCredentials named credential. Predictive scoring requires the Health Cloud Scoring Data Kit, verified data model object mappings, and a scoring framework that writes results to Clinical Service Request records. Patient and provider outreach uses Marketing Cloud communication subscriptions to deliver email and SMS messages.

**External Referral Intake**

External referral intake can require:

- Intelligent Document Reader
- Experience Cloud
- Create Referral OmniScript
- Web-to-Case
- Referral Management Analytics
- reCAPTCHA v2
- A Google reCAPTCHA site key and secret key
- Allowed-domain and Content Security Policy configuration

The guest referral portal requires an Experience Cloud site, guest-user permissions, and reCAPTCHA security.

**Permissions and Licenses**

The documented workflow identifies these requirements:

- Salesforce admin access
- Enterprise or Unlimited Health Cloud license
- OmniStudio Admin permission set
- Action Plans permission set license
- BRERuntimeAddOn license
- BREDesignerAddOn license
- MuleSoft Direct access
- External electronic health record credentials
- Data Cloud license
- Marketing Cloud Next Growth Edition or Advanced Edition
- Experience Cloud license and guest-user permissions
- Identity and Access Management for Agentforce Voice

The OmniStudio Admin permission set is required to configure Criteria-Based Search and Filter. The HealthCloudPSProviderCardContainer FlexCard used in provider card views also requires this permission set.

The Action Plans permission set license supports structured referral checklists, including document tracking and approvals. Business Rules Engine licenses support automated Clinical Service Request status updates. The workflow clones the Patient Referral Expression Set and Decision Table.

**Supported Editions**

- Marketing Cloud outreach requires Marketing Cloud Next Growth Edition or Advanced Edition.
- Agentforce Voice requires Identity and Access Management.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e301">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e308">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e315">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e322">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e301 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e308 ">Authenticates the org, reads configuration, and deploys supported
              metadata.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e315 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e322 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e301 ">Claude Code</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e308 ">Runs Salesforce Skills and CLI commands from a Salesforce DX
              project.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e315 ">Available from Anthropic</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e322 ">Use it or another supported assistant</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e301 ">Agentforce Vibes</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e308 ">Alternative assistant with public Salesforce Skills
              preloaded.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e315 ">Depends on Salesforce entitlements</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e322 ">Alternative</td>

          </tr>
        </tbody>
      </table>

## What the Initial-Setup Recipe Enables

During initial setup, the agent enables and configures the Referral Management setup foundation in dependency order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e403">
              <p style="margin-bottom:0;"><strong>Recipe</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119990e410">
              <p style="margin-bottom:0;"><strong>What the recipe does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e403 ">Set up internal referral management</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e410 ">Checks readiness and configures the core referral process from
              intake through provider assignment and closure.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e403 ">Standardize referral work</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e410 ">Configures Clinical Service Request layouts, stages, actions,
              related information, and actionable work lists for
              coordinators.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e403 ">Create and orchestrate referrals</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e410 ">Guides you through patient and provider selection, document
              collection, case creation, and lifecycle orchestration.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e403 ">Add advanced referral services</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d119990e410 ">Guides you through optional eligibility, authorization, scoring,
              outreach, appointment synchronization, and external intake when
              required licenses and integrations are available.</td>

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

**Connect to the Headless 360 MCP server**

To use the AI agent, connect to the Headless 360 MCP server. For step-by-step instructions, see the Connecting an MCP Client guide.

## Agentic Tips

- **Recommended prompts:** Start by describing the goal in natural language. Suggested example utterances include “Set up Referral Management,” “Configure referrals in Health Cloud,” “Enable referral intake and routing,” “Help me set up provider referrals,” and “Prepare my org to receive and route patient referrals.” To go beyond basic intake, use a prompt such as “Configure Referral Management with scoring and routing” or “Configure Referral Management and all optional capabilities.”
- **Interaction pattern:** Ask Claude to set up Referral Management, and let it validate the org first. The intended flow is:
    
    - Validate prerequisites and licensing
    - Confirm that the underlying Health Cloud foundation is in place
    - Configure referral intake, scoring, and routing
    - Verify that setup completed successfully
    - Add the Referral-related components to the console
    
    Depending on the org's capabilities, the setup runs as a guided (manual) path or an automated path.
- **Approvals:** Before proceeding, confirm the setup with the admin. This setup requires Person Accounts and Digital Experiences. If they aren’t currently active, you will be prompted to enable them. Enabling these features is irreversible.
- **Context to provide:** An authenticated admin session for the target org, with the necessary Referral Management and Health Cloud licenses already provisioned. Never paste credentials into a prompt. Complete this setup in a new org. While these setup steps work alongside basic Health Cloud or standard feature configurations, custom implementations or existing org modifications might not be supported.

## Design Considerations

- Complete Health Cloud Basic Setup before configuring Referral Management.
- Enable Person Accounts, OmniStudio, and the Health Cloud Foundation before beginning this workflow.
- If Health Cloud Basic Setup is incomplete, complete it before continuing.
- Treat Provider Search as recommended rather than required.
- Enable Data Pipelines and Actionable Segmentation before creating Actionable Lists.
- Activate all subflows before activating the Referral Management - Automate Clinical Service Request Review orchestration flow.
- Obtain reCAPTCHA keys from the Google reCAPTCHA Admin Console for the guest referral portal.
- Configure allowed domains, guest-user permissions, and Content Security Policy settings for the Experience Cloud site.
- Configure eligibility verification, prior authorization, scoring, outreach, appointment synchronization, and external intake only when their required licenses and external integrations are available.
- Skip a step and return to it later when necessary. The intended workflow detects existing metadata and resumes without duplicating completed configuration.
- Use this workflow for an org with freshly completed Health Cloud Basic Setup.
- Handle orgs with existing referral workflows through a separate workflow.

- **[Configure Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_configure_referral_management_with_ai_skills.htm&release=264.0.0&type=5)**  
    Use a supported AI coding assistant to configure Clinical Service Requests, internal referral creation, lifecycle orchestration, and, when the required licenses are available, external referral intake.