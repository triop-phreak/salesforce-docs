---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1af408df7ec0ec0c664e8893cb24fa9decb473735b04e6eb761a7bff18d6f7e3
title: Salesforce AI Skills for Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 557b5287a88ee13921528bf9709a4c092cb245a9f9290afec4f41322da50633c
description: Use AI Skills to manage the full lifecycle of your sandboxes from your AI coding client.
products:
  - Salesforce Platform
release: "264"
---
# Salesforce AI Skills for Sandboxes

Use AI Skills to manage the full lifecycle of your sandboxes from your AI coding client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11791e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11791e67 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11791e67 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11791e67 ">To create, refresh, activate, and delete a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11791e67 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
            sandbox types)</td>

        </tr>
      </tbody>
    </table>

AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) in GitHub. See [AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) in the Salesforce Development Plugin Guide for more information.

[`platform-sandbox-configure`](https://github.com/forcedotcom/sf-skills/blob/main/skills/platform-sandbox-configure)

Manage your Salesforce sandboxes with these tasks:

- List all sandboxes.
- Get the details for a specific sandbox by name or ID.
- Create a new sandbox.
- Refresh an existing sandbox with the latest production metadata and data.
- After a copy completes, activate a sandbox.
- Discard a completed refresh.
- Verify if the activation or deletion of a sandbox is complete.
- Check how many licenses are available or used by license type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This skill doesn’t support cloning a sandbox.

Sample prompts:

- “Show me all of my sandboxes.”
- “What's the status of ExampleSandbox?”
- “Activate sandbox 07E...”
- “Discard the refresh on ExampleSandbox.”
- “Delete sandbox 07E...”

[`automation-sandbox-post-copy-config-generate`](https://github.com/forcedotcom/sf-skills/tree/main/skills/automation-sandbox-post-copy-config-generate)

Generate a sandbox configuration JSON file from a document that describes your organization’s settings for a newly created or refreshed sandbox. The settings in scope are the outbound messages to external endpoints and the remote site settings. The skill supports these file formats for your organization’s configuration document:

- .pdf
- .xlsx
- .csv
- .json
- .docx
- .md
- .txt
- Images, such as a screenshot of an endpoint table.

With the JSON file that this skill generates, you can apply the settings to a sandbox using the automation-sandbox-post-copy-configure skill.

Sample prompts:

- “The refresh of ExampleSandbox is complete. Can you create its post-refresh configuration file from SandboxSettings.csv?”
- “Generate the post-copy configuration file for ExampleSandbox using SandboxSettings.png as a reference.”

[`automation-sandbox-post-copy-configure`](https://github.com/forcedotcom/sf-skills/tree/main/skills/automation-sandbox-post-copy-configure)

Apply the configuration JSON file that was created with automation-sandbox-post-copy-config-generate to a newly created or refreshed sandbox.

Sample prompts:

- “Apply post-copy-config.json to ExampleSandbox.”
- “Configure the refreshed sandbox 07E… with post-copy-config.json.”