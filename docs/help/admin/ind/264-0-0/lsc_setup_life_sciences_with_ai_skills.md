---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87383ddd9c1f2629b3b71a0293eb2a3be567e21f76525d6b99a55d742b06e1cd
title: Set Up a Field Rep’s First Visit with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_setup_life_sciences_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_setup_life_sciences_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 708b2048b1d5e5ecebe11b8c2825818ebd68b6875330b1bc46bcff4a99929f83
description: Configure a new Life Sciences org for field sales representatives through a guided conversation with an AI coding assistant, such as Claude Code or Agentforce Vibes, and Salesforce CLI. When you ask the assistant to set up Life Sciences, the Customer Engagement set up skill validates prerequisites, deploys the starter configuration, creates a three-level territory hierarchy, assigns the representative and admin to the territory, provisions a field sales representative, creates test visit data, and summarizes the results.
products:
  - Life Sciences
release: "264"
---
# Set Up a Field Rep’s First Visit with AI Skills

Configure a new Life Sciences org for field sales representatives through a guided conversation with an AI coding assistant, such as Claude Code or Agentforce Vibes, and Salesforce CLI. When you ask the assistant to set up Life Sciences, the Customer Engagement set up skill validates prerequisites, deploys the starter configuration, creates a three-level territory hierarchy, assigns the representative and admin to the territory, provisions a field sales representative, creates test visit data, and summarizes the results.

You can validate the test visit created by the skill in the Life Sciences Cloud Mobile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Built-in Guardrails: The agent always verifies your org's record data first and prompts for your approval before performing any org-wide actions.

## Scenario

Maya, a Life Sciences admin has a supported Salesforce org with the Life Sciences Cloud for Customer Engagement managed package installed and needs to prepare it for a field sales representative. Instead of completing the setup steps individually, Maya asks the AI coding assistant to set up Life Sciences for field sales representatives. The Customer Engagement set up skill checks if the org is ready for set up, deploys the selected starter configuration, proposes and creates a territory hierarchy, provisions the representative, creates test visit data, and provides a summary for review. Maya then validates the test visit data using the mobile experience on an iPad.

## Requirements

Permissions

Available to users with the Health Cloud Starter permission set and the Life Sciences Commercial Admin permission set.

Editions and Licenses

Available in Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.

Prerequisites

- A blank Life Sciences Cloud org.
- A supported AI coding assistant, such as Claude Code or Agentforce Vibes
- Salesforce CLI
- Git
- jq
- Salesforce Skills installed from [https://github.com/forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills). Applicable only for Claude. For Agentforce Vibes, the skills are automatically installed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences skills don’t install the managed package. If the package isn’t available in your org, contact your Salesforce account team or provisioning admin.

**Suggested Technology and Experience**

Recommended for Salesforce admins who are comfortable navigating Salesforce Setup and running AI coding tools. Use a supported AI coding assistant in an org connected through Salesforce CLI. You must be able to install and run Salesforce CLI, Git, and jq.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note No prior experience for managing territory is required to run this setup.

## Available AI Skills

Automate the setup of a new Life Sciences Cloud org using these AI skills:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178947e125">
              <p style="margin-bottom:0;"><strong>Life Sciences Skills</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178947e132">
              <p style="margin-bottom:0;"><strong>Skill Type</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178947e139">
              <p style="margin-bottom:0;"><strong>Exact Skill Name</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178947e146">
              <p style="margin-bottom:0;"><strong>What the Skill Does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e125 ">Field Sales Coordinator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e132 ">Coordinating skill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e139 "><code>life-sciences-fieldsalesrep-coordinate</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e146 ">Runs the complete field sales setup. It validates prerequisites,
              deploys the starter configuration, configures territories,
              provisions a field sales representative, and creates test visit
              data.</td>

          </tr>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e125 ">Prerequisites Validator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e132 ">Subskill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e139 "><code>life-sciences-prerequisites-validate</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e146 ">Checks whether the connected org meets the Life Sciences
              prerequisites. It reports passes, failures, and warnings and
              provides steps to resolve issues. It doesn’t change org
              settings.</td>

          </tr>
          <tr class="">
            <td data-label="Life Sciences Skills" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e125 ">Territory Configurator</td>

            <td data-label="Skill Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e132 ">Subskill</td>

            <td data-label="Exact Skill Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e139 "><code>life-sciences-territory-configure</code></td>

            <td data-label="What the Skill Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178947e146 ">Creates a territory type, a territory model, and a three-level
              hierarchy consisting of a region, district, and territory. It asks
              for approval before activating the territory model.</td>

          </tr>
        </tbody>
      </table>

## Agentic Tips

- Connect Salesforce CLI to the org that you want to configure and run the assistant with admin access and the required permission sets.
- Review each summary and confirm each change before continuing. If a required step fails, the coordinating skill stops before it begins dependent configuration and explains how to resolve the issue.
- Choose the page layouts and Lightning pages to deploy when prompted.
- Review the territory hierarchy and warning before approving territory-model activation.
- Review changes to Multiple Currencies, State and Country/Territory Picklists, and Person Accounts with your implementation team. You can’t reverse these actions after completing them.
- Validate the mobile experience manually on an iPad.

## Design Considerations

Keep these design considerations in mind when you set up Customer Engagement with an AI coding assistant.

- The required managed package must already be installed. The Life Sciences skills don’t install it.
- The setup skill can’t complete a secure browser sign-in or respond to authentication prompts.
- The prerequisite skill performs read-only checks. It identifies passes, failures, and warnings and provides remediation steps, but it doesn’t change failed org settings. Differences from recommended Account and Case sharing defaults produce warnings because the appropriate access model depends on your implementation.
- The territory skill asks for approval before activating the model. An activated territory model can be deactivated but can’t be deleted. The standalone territory skill creates the hierarchy but doesn’t assign users.
- The source provides Claude Code installation and skill-management commands and identifies Agentforce Vibes as an alternative supported AI client.

- **[Configure Customer Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_life_sciences_with_ai_skills.htm&release=264.0.0&type=5)**  
    Accelerate time to market and reduce setup complexity for field sales representatives by using an AI assistant to automatically deploy starter configurations, establish territory hierarchies, and provision test visit data in a new Life Sciences Cloud org.