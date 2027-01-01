---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6b71aa8f2ed58113f771551caaf67bd1a29cd649b0d20e2be452d652d7c97b1
title: Set Up Key Account Management with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_setup_key_account_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_setup_key_account_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b75e1f26f0d75b8e9ce7642f983e1e9ca846228a515bd0131538e8d4d45248e
description: Configure a new Life Sciences Cloud org for key account managers through a guided conversation with an AI coding assistant, such as Claude Code or Agentforce Vibes, and Salesforce CLI. The orchestrator skill validates prerequisites and deploys the starter configuration. It builds and activates a territory model, creates participant roles and sprints, and seeds planning reference data and action plan templates. It then provisions a key account manager, generates the object metadata cache, and summarizes the results.
products:
  - Life Sciences
release: "264"
---
# Set Up Key Account Management with AI Skills

Configure a new Life Sciences Cloud org for key account managers through a guided conversation with an AI coding assistant, such as Claude Code or Agentforce Vibes, and Salesforce CLI. The orchestrator skill validates prerequisites and deploys the starter configuration. It builds and activates a territory model, creates participant roles and sprints, and seeds planning reference data and action plan templates. It then provisions a key account manager, generates the object metadata cache, and summarizes the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Starting with a blank org where the Life Sciences Cloud for Customer Engagement managed package is installed, deploy the metadata and configuration required for the key account and territory planning experience. Create a three-level territory hierarchy, assign the key account manager and the admin to the territory, seed strategic account and healthcare professional (HCP) data and an action plan template blueprint, provision the key account manager, and generate the object metadata cache. Finally, review the setup summary and validate the account planning experience on the iPad.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Built-in Guardrails: The agent always verifies your org's record data first and prompts for your approval before performing any org-wide actions.

## Scenario

Maya, a Life Sciences admin, has a supported Salesforce org with the Life Sciences Cloud for Customer Engagement managed package installed and needs to prepare it for a key account manager. Instead of completing the setup steps individually, Maya asks the AI coding assistant to set up Key Account Management in Life Sciences Cloud. The coordinating skill checks whether the org is ready, deploys the starter configuration, proposes and creates a territory hierarchy, seeds planning data, provisions the key account manager, and provides a summary for review. Maya and the key account manager then validate the account planning experience on an iPad.

## Requirements

Permissions

Available to users with the Health Cloud Starter permission set, the Life Sciences Commercial Admin permission set, and the Life Sciences Key Account Management permission set.

Editions and Licenses

Available in Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.

Prerequisites

- A blank Life Sciences Cloud org.
- Life Sciences Cloud for Customer Engagement managed package.
- A supported AI coding assistant, such as Claude Code or Agentforce Vibes.
- Salesforce CLI
- Git
- jq
- Salesforce Skills installed from [https://github.com/forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills). Applicable only for Claude. For Agentforce Vibes, the skills are automatically installed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences skills don’t install the managed package. If the package isn’t available in your org, contact your Salesforce account team or provisioning admin.

**Suggested Technology and Experience**

Recommended for Salesforce admins who are comfortable navigating Salesforce Setup and running AI coding tools. Use a supported AI coding assistant in an org connected through Salesforce CLI. You must be able to install and run Salesforce CLI, Git, and jq.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note No prior experience for managing territory or planning blueprints is required to run this setup.

## Available AI Skills

Automate the setup of a new Life Sciences Cloud org for key account managers using these AI skills:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221305e156">
              <p style="margin-bottom:0;"><strong>Life Sciences Skills</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221305e163">
              <p style="margin-bottom:0;"><strong>Skill Type</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221305e170">
              <p style="margin-bottom:0;"><strong>Exact Skill Name</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221305e177">
              <p style="margin-bottom:0;"><strong>What the Skill Does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e156 ">Key Account Management Coordinator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e163 ">Coordinating skill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e170 "><code>life-sciences-kam-coordinate</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e177 ">Runs the complete Key Account Management setup. It validates
              prerequisites, deploys the starter configuration, configures
              territories, seeds planning data, and provisions a key account
              manager.</td>

          </tr>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e156 ">Prerequisites Validator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e163 ">Subskill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e170 "><code>life-sciences-prerequisites-validate</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e177 ">Checks whether the connected org meets the Life Sciences
              prerequisites. It reports passes, failures, and warnings and
              provides steps to resolve issues. It doesn’t change org
              settings.</td>

          </tr>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e156 ">Territory Configurator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e163 ">Subskill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e170 "><code>life-sciences-territory-configure</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d221305e177 ">Creates a territory type, a territory model, and a three-level
              hierarchy consisting of a region, district, and territory. It asks
              for approval before activating the territory model.</td>

          </tr>
        </tbody>
      </table>

## Agentic Tips

- Connect Salesforce CLI to the org that you want to configure and run the assistant with admin access and the required permission sets.
- Review each summary and confirm each change before continuing. If a required step fails, the coordinating skill stops before it begins dependent configuration and explains how to resolve the issue.
- Confirm business-framed picklists, such as role types, influencer levels, strengths, statuses, and assessment task categories, when prompted.
- Review the territory hierarchy and warning before approving territory-model activation.
- Review changes to Multiple Currencies, State and Country/Territory Picklists, Person Accounts, and publishing action plan templates. You can’t reverse these actions after completing them.
- Validate the mobile experience manually on an iPad.

## Design Considerations

Keep these design considerations in mind when you set up Key Account Management with an AI coding assistant.

- The required managed package must already be installed. The Life Sciences skills don’t install it.
- The setup skill can’t complete a secure browser sign-in or respond to authentication prompts.
- The prerequisite skill performs read-only checks. It identifies passes, failures, and warnings and provides remediation steps, but it doesn’t change failed org settings.
- The territory skill asks for approval before activating the model. An activated territory model can be deactivated but can’t be deleted.
- To import record names that contain ampersands, for example P&T, use JSON tree imports rather than CLI flag parameters.
- To make sure profile and FlexiPage metadata succeed, run all deployments from inside the project directory that matches source API version 65.0.

- **[Configure Key Account Management](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_key_account_management_with_ai_skills.htm&release=264.0.0&type=5)**  
    Accelerate time to market and reduce setup complexity for key account managers by using an AI assistant to deploy starter configuration, establish a territory hierarchy, seed planning data, and provision a key account manager in a new Life Sciences Cloud org.