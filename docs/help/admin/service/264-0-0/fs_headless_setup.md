---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ad5d1e8bfa2426dfbd6effc774b8be362fffcbb2b3e1b240e3f84f4adc237e1
title: Accelerate Field Service Setup and Mobile Operations with Your Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_headless_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_headless_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f24981ce20dc065bd0763554c8982f5864f855b032bced9c79f3bb55622ae3
description: Use your preferred coding AI assistant to set up a foundation for Field Service by using headless operations. Save time by describing what you want in plain language. Your agent runs the matching skill and writes confirmed changes to your org.
products:
  - Field Service
release: "264"
---
# Accelerate Field Service Setup and Mobile Operations with Your Coding Agent

Use your preferred coding AI assistant to set up a foundation for Field Service by using headless operations. Save time by describing what you want in plain language. Your agent runs the matching skill and writes confirmed changes to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d170128e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170128e59 ">To set up Field Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170128e59 ">Field Service admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170128e59 ">To configure the Field Service mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170128e59 ">Customize application</td>

          </tr>
        </tbody>
      </table>

## Scenario

A Salesforce admin at your company wants to lay a foundation for Field Service operations by setting up scheduling policies, work types, and mobile app configurations. To accomplish this efficiently without navigating complex manual steps, the admin connects a coding agent to the Headless 360 MCP Server and describes the operational requirements. The coding agent evaluates org settings, recommends matching skills, and creates the requested Field Service records and configurations with admin approval. It then lists any remaining manual setup steps.

## Before You Begin

- Connect your coding agent to the [Salesforce Hosted MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html).
- Make sure the agent is connected to your org as an authenticated admin user with the required user permissions.

## How It Works

Describe what you want in plain language, and your coding agent does the rest.

1. Describe your goal in a prompt.
    
    Optionally, ground your prompt with information about your company, such as the company website.
2. Your agent identifies the appropriate skill for your goal.
3. The agent asks questions or proposes a design, and you review it.
4. After you confirm, the agent writes the records or metadata to your org in a single transaction.

Review each proposed design before you confirm it. Some skills generate changes, such as flows, that you must activate yourself, as noted in the skill descriptions.

## Set Up Field Service and Scheduling

Use these skills to build your Field Service foundation and scheduling policies.

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Field Service Setup Orchestrator (`sfs-field-service-setup-orchestrator`) | Start a guided setup. | “Help me set up Field Service for my team.” |
| Field Service Foundation Setup Designer (`sfs-foundation-setup-designer`) | Create foundation records (work types, skills, service territories, and operating hours). You can build foundation records from a description or from existing data. | “Set up territories and operating hours for our East region.” |
| Field Service Scheduling Policy Designer (`sfs-scheduling-policy-designer`) | Create a scheduling policy. | “Create a scheduling policy for emergency repairs.” |
| Field Service Work Rule Designer (`sfs-work-rule-designer`) | Define which resources and time slots can take an appointment (work rules). | “Only let certified technicians take HVAC jobs.” |
| Field Service Service Objective Designer (`sfs-service-objective-designer`) | Set optimization priorities (service objectives). | “Prioritize minimizing travel time in my policy.” |
| Field Service Create Objects (`sfs-sobject-create`) | Create specific records directly. | “Create these work types in my org.” |

## Configure the Field Service Mobile App

Use these skills to brand the mobile app and set up Einstein features for your mobile workers.

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Field Service Mobile Branding (`fs-mobile-branding`) | Apply brand colors to the Field Service mobile app. The agent checks standard accessibility compliance in light and dark mode. | “Apply our brand colors to the mobile app.” |

## Build and Manage Data Capture Forms

Use these skills to design, deploy, edit, and troubleshoot Data Capture forms.

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Field Service Data Capture Form Designer (`fs-data-capture-form-designer`) | Design a form from a description, a PDF, or a photo of a paper form. | “Build a form from this inspection checklist PDF.” |
| Field Service Data Capture Form Deployer (`fs-data-capture-form-deployer`) | Deploy a form and connect it to a work order so that it appears on mobile. | “Deploy this form and attach it to work orders.” |
| Field Service Data Capture Form Editor (`fs-data-capture-form-editor`) | Update a form that’s already deployed. | “Add a signature field to my safety form.” |
| Field Service Data Capture Form Reference (`fs-data-capture-reference`) | Troubleshoot a form that doesn’t appear or fails to deploy. | “Why isn’t my form showing on the mobile Forms tab?” |
| Field Service Migrate to Data Capture (`field-service-data-capture-migrate`) | Convert a legacy mobile screen flow to Data Capture. | “Migrate my legacy inspection flow to Data Capture.” |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Migrated flows are deployed as drafts. Activate them manually after you review them.

## Considerations

- Confirm each design before the agent writes to your org.
- Try changes in a sandbox before production.
- Migrated flows aren’t active until you activate them.

#### See Also

- [_Salesforce Developers_: Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Developers_: Overview of the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_GitHub_: Salesforce AI Skills](https://github.com/forcedotcom/afv-library/tree/main/skills)