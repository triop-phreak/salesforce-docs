---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50387b041d4d4bbb19d8df561c87955a81373e7e7712d09ac8e66e7f6e19200c
title: Set Up Home Health with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_home_health_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13e2a63460719128bbaf9956e1385d1d1cc8d7e371c4849cfb1a74c742dff0ab
description: Prepare a Salesforce org to coordinate care delivered in patients' homes through a conversation with an AI coding assistant. Describe your business needs, and the assistant selects the recipes that check prerequisites, enable Home Health, and prepare experiences for care teams and patients.
products:
  - Health
release: "264"
---
# Set Up Home Health with AI Skills

Prepare a Salesforce org to coordinate care delivered in patients' homes through a conversation with an AI coding assistant. Describe your business needs, and the assistant selects the recipes that check prerequisites, enable Home Health, and prepare experiences for care teams and patients.

Describe your business needs, and your assistant selects the appropriate recipes and guides you through checking prerequisites, enabling Home Health and scheduling capabilities, defining care resources and service regions, configuring visit automation, and preparing experiences for care teams and patients.

For the setup steps, see [Set Up Home Health with AI Agent](https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_agent.htm&release=264.0.0&type=5 "Use an AI coding assistant to enable Home Health, configure care delivery and visit automation, and prepare the app, mobile access, and patient portal.").

## Scenario

Maya is a Salesforce admin at Cedar Valley Health, a regional healthcare provider. Her company has completed Health Cloud Basic Setup and plans to coordinate and deliver care in patients' homes. Because Maya hasn't configured Home Health before, she must set up interdependent licenses, settings, resources, and automation in the correct order.

Maya asks Claude to set up Home Health. The workflow validates the Health Cloud and Home Health prerequisites, turns on Home Health and scheduling features, and guides her through permission-set assignments and company-specific configuration. With Maya's approval, it configures care resources, operating hours, service territories, work types, skills, scheduling policies, visit automation, the Home Health app, mobile access, and a patient portal. The workflow saves completed work so that Maya can skip a step and return to it later.

After Maya completes the setup, schedulers at a home health agency use the resources, territories, work types, skills, and automation that you configured to coordinate and schedule home visits. Clinicians can access visit information from mobile devices, and patients can view, schedule, and reschedule visits in the patient portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Budget management and Agentforce features require additional configuration and applicable licenses.

## Requirements

**Products and Features**

- Health Cloud with Health Cloud Basic Setup completed
- Home Health
- Home Health add-on license
- Field Service
- Enhanced Scheduling and Optimization
- OmniStudio
- Person Accounts
- Scheduling policies and an appointment bundle policy
- Service resources
- Operating hours and scheduling time slots
- Service territories
- Work types and skills
- Service report templates
- Visit-management flows for resource absences, electronic visit verification, visit dependencies, and rescheduling
- Home Health app
- Field Service mobile access
- Connected Headless 360 MCP server

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

**Optional:** Experience Cloud patient portal, Budget Management, and Agentforce for Home Health

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Person Accounts must already be enabled as part of Health Cloud Basic Setup. Person Accounts can't be turned off after they're enabled.

Home Health setup uses organization-specific data for service resources, operating hours, service territories, work types, skills, and service report templates. Provide this information directly or upload it when prompted.

The patient portal uses Experience Cloud and includes the Home Health Patient Visits component and flows for scheduling and rescheduling visits.

Budget Management requires Context Service, Salesforce Pricing, Revenue Lifecycle Management, product catalogs, pricing procedures, and document generation.

Agentforce for Home Health requires Agentforce and Data Cloud licenses. The documented configuration also includes Service Cloud Voice, a contact center, Home Health topics, a data library, and service recommendations.

**Permissions**

- Salesforce admin account with access to the target org.
- Home Health licenses for the users who need Home Health capabilities, such as care coordinators, schedulers, clinicians and caregivers, and Salesforce admins.
- Home Health Visit record type and the Home Health app assigned to the applicable profiles.
- Mobile care resources require access to the records and capabilities used during home visits. The setup grants access to Work Order, Service Appointment, Account, Care Plan, Medication, and Service Report records. It also configures offline access to service appointments and a mobile user's own work orders.
- Patient portal users require permissions and sharing settings that restrict them to their own visits.
- Agentforce actions require applicable action permissions.

**Editions**

This setup supports Enterprise Edition and Unlimited Edition.

**Prerequisites**

- Health Cloud Basic Setup completed
- Health Cloud installed
- Home Health add-on license provisioned
- OmniStudio enabled
- Person Accounts enabled
- Salesforce admin access to the target org
- Claude authenticated to the target org

The core workflow begins with Home Health not enabled and configures the remaining Home Health foundation. It validates Health Cloud and the Home Health add-on license before continuing.

The setup is designed to detect existing org metadata, resume from the appropriate point, and avoid duplicating completed steps. You can skip a step and return to it later.

The documented workflow doesn't fully support orgs with existing Home Health or Field Service configurations. Handling existing Field Service installations, work types, skills, service territories, and scheduling-policy conflicts is identified as future scope.

Additional prerequisites apply to optional capabilities.

- Agentforce for Home Health requires Agentforce and Data Cloud licenses.
- The documented Agentforce configuration uses Service Cloud Voice.
- Organization-specific setup requires data for service resources, operating hours, service territories, work types, skills, and service report templates.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e255">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e262">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e269">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e276">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e255 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e262 ">Authenticates the org, reads configuration, and deploys supported
              metadata.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e269 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e276 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e255 ">Claude Code</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e262 ">Runs Salesforce Skills and CLI commands from a Salesforce DX
              project.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e269 ">Available from Anthropic</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e276 ">Use it or another supported assistant</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e255 ">Agentforce Vibes</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e262 ">Alternative assistant with public Salesforce Skills
              preloaded.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e269 ">Depends on Salesforce entitlements</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e276 ">Alternative</td>

          </tr>
        </tbody>
      </table>

## What the Initial-Setup Recipe Enables

During initial setup, the agent enables and configures the Home Health setup foundation in dependency order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e357">
              <p style="margin-bottom:0;"><strong>Recipe</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249196e364">
              <p style="margin-bottom:0;"><strong>What the recipe does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e357 ">Set up Home Health in a new org</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e364 ">Checks readiness and guides you through the foundational,
              operational, automation, and user-experience configuration for
              home-based care.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e357 ">Configure care delivery</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e364 ">Helps define care resources, providers, availability, service
              regions, visit types, required qualifications, and scheduling
              policies.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e357 ">Automate visit management</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e364 ">Guides you through configuring recurring scheduling and supported
              flows for absence, visit verification, dependencies, and
              rescheduling.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e357 ">Prepare staff and patient experiences</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d249196e364 ">Guides you through configuring the Home Health app, mobile access
              for field clinicians, and an optional patient site for viewing and
              managing visits.</td>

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

## Design Considerations

- Start state: Health Cloud Basic Setup is complete, with Person Accounts and OmniStudio enabled, and the Home Health add-on license is provisioned.
- You can skip any step and return later. The workflow detects the org's metadata state to determine where to begin and to avoid duplicating steps.
- Some steps require admin input to upload or enter metadata, including service resources, operating hours, service territories, work types, skills, and service report templates.
- Person Accounts enablement from Health Cloud Basic Setup is permanent and can't be reversed.
- The recurring scheduling and visit-management workflows have to be set manually.

- **[Set Up Home Health with AI Agent](https://help.salesforce.com/s/articleView?id=ind.hc_setup_home_health_with_ai_agent.htm&release=264.0.0&type=5)**  
    Use an AI coding assistant to enable Home Health, configure care delivery and visit automation, and prepare the app, mobile access, and patient portal.