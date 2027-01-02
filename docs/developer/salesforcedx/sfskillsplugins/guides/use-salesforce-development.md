---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b4bd49798897b9d282d2898a2699acfb58cfd2d69501e06ce8d6dbee8dd45f5
title: Build, Test, and Deploy with the Salesforce Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/use-salesforce-development.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98aa13bc44e18d924fe73462d91182eceab83d002d0cefdf0fe775d58434e9d4
products:
  - Salesforce Platform
---
# Build, Test, and Deploy with the Salesforce Development Plugin

Use natural-language prompts and guided workflows to build, test, and deploy with the Salesforce Development plugin. [Install the plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md) and [set up a Salesforce DX project and development org](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/set-up-salesforce-project-org.md) before you begin.

## Start a Development Session

In Claude Code, start a session from your project directory:

```bash
claude
```

Run `/salesforce-development:welcome` to see the session banner, including the detected project and org, org edition and API version, project metadata counts, MCP server status, and a next-step hint. Then enter a natural-language prompt. You don't need to memorize slash commands.

In Codex, start a session in your project and describe your Salesforce task. The startup banner uses local project facts and the configured org alias. Ask for Salesforce status to inspect live org details.

Codex support is included in the Development plugin. Its adapters provide edit guidance for multi-file work and check LWC scaffolds. The `experience-lwc` companion adds advisory checks after edits; automatic checks use bundled template and Salesforce Lightning Design System (SLDS) validators. Run optional SLDS Linter and Code Analyzer checks explicitly. These checks supplement your review, tests, and deployment verification.

To confirm that your project and org are ready, enter these prompts:

- "Am I ready for development?"
- "Validate that I can deploy to this org."

Then describe your task. For example:

- "What can I do here?"
- "Generate a custom object `Project__c` with fields for Name, Status, Due Date, and Owner."
- "Write a test class for `AccountTerritoryService` and run it."
- "Deploy the current changes to my sandbox."

Review each proposed project, org, and deployment action before you approve it. Check the target org, source changes, and test results before deployment. Codex doesn't automatically deploy after edits.

## Build a Lightning App

Describe a small app and identify its target development org. For example:

```text
Build an Account Explorer Lightning app with a searchable list and selected-account details. Use fictional sample Accounts in my development org. Recommend any companion plugin you need, and show me the changes before deployment.
```

Review any Experience LWC recommendation and approve installation. In Claude Code,
run `/reload-plugins`; in Codex, start a new session and resubmit the task. After an
approved deployment, open the app and verify search, selection, and record access.

## Generate Apex and Tests

Add a discount limit to an Apex service and test the boundary conditions. For example:

```text
Update the discount service to reject discounts above 30%. Follow this project's patterns and add tests for 30%, 31%, and negative values. Show me the changes before deployment.
```

Review the diff, run the Apex tests, and inspect any failures. Confirm that the accepted and rejected values match the requirement.

For static analysis or an architecture review, ask for the `salesforce-code-quality` companion plugin. It provides Salesforce Code Analyzer workflows separately from the Development plugin. Review the recommendation and approve installation. Reload the plugin or start a new session as required by your client. Then resume the task.

## Create Configuration Metadata

Choose Custom Metadata Types for configuration that you package and deploy with your application. Choose a hierarchy Custom Setting when values need org defaults with profile or user overrides.

For authoritative Metadata API types, fields, and enum values beyond the generation workflow, ask the agent to use `platform-metadata-api-context-get`. This reference complements the standard-object and Tooling API schema workflow below.

### Custom Metadata Types

Create deployable integration configuration:

```text
Create an Integration Endpoint Custom Metadata Type with Base URL, Timeout, and Active fields. Add a sample configuration record and show the metadata before deploying to my development org.
```

Inspect the generated type, fields, and record. After an approved deployment, verify that the configuration is available in the selected org.

### Custom Settings

Create defaults that support user or profile overrides:

```text
Create a Support Preferences hierarchy Custom Setting with Default Case Priority and Escalation Enabled fields. Explain how to set an org default and a user override.
```

Review the generated fields and verify that the org default and override return the intended values.

## Manage Org Data and Verify Schema

Use the selected org's data and schema to check your inputs before importing records or building queries.

### Find Existing Metadata

Check for existing metadata before creating something new or writing code against an assumed API name. For example:

```text
Find existing metadata related to customer onboarding before creating anything new. Use semantic discovery if available; otherwise search by name and label. Tell me which method you used and confirm the API names before proposing changes.
```

The `platform-metadata-discovery-get` skill selects a discovery method. For meaning-based searches, `platform-metadata-grounding-get` uses Salesforce Catalog through the available MCP connection. [Set up optional metadata grounding](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md#optional-metadata-grounding) before relying on semantic searches. If grounding isn't available, review the name and label search results and their limitations before deciding that new metadata is needed.

### Export and Import Data

Start with a small sample before a larger import or export. For example:

```text
Export a small sample of sandbox Accounts to CSV. Help me update Industry values. Preview the target org, field mappings, and affected records before I approve the import.
```

Check the target org, record count, and field mappings. After the approved import, query the affected records to verify the changes. For larger datasets, ask for a bulk import or export workflow.

### Verify Standard-Object and Tooling API Schema

Inspect the selected org's schema before generating a query:

```text
Verify which standard Account fields are queryable in this org. Then check the Tooling API schema for ApexClass and build a query using supported fields.
```

Review the schema results and run the generated queries against the selected org. Field availability and access can vary by org.

## Build an Internal React App

In Claude Code, use the `experience-react` companion plugin to build an internal React app that lists sample Accounts.

Before you begin, confirm that your development org meets the [Multi-Framework setup requirements](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html). You also need an authenticated Salesforce DX project and permission to access the objects and fields the app uses. Start with mock data until you confirm live data access.

1. Describe the app and its audience:

   ```text
   Build an internal React app that displays sample Accounts with Name and Industry. Start with mock data. Recommend the Salesforce plugin I need and explain the org requirements before creating files.
   ```

2. Review the `experience-react` recommendation and approve installation. Run `/reload-plugins` and enter `continue` to resume.

3. Ask the agent to scaffold the `reactinternalapp` template as a [UIBundle](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-project-structure.html) and install its dependencies. Review the destination before creating files. Add the Account list. Confirm object, field, and user access before replacing mock data with org data. Fetch the selected org's GraphQL schema and generate query types when connecting live data; repeat these steps after changes to metadata or permissions.
4. Run the generated project's checks and preview instructions. Verify loading, empty, and error states as well as the populated list.
5. Review the UI and metadata diff. Then approve deployment to the selected development org. Review and assign the generated app permission set to the intended users. Open the app from the Salesforce App Launcher; the internal React app opens on the Salesforce app domain. Verify the Account list, search, filters, and detail navigation.

The result is an internal Account-list app with verified data access and predictable loading and error behavior.

Digital Experience hosting is an alternative for a site-based app. It requires a separate site, access configuration, and site deployment steps. Don't assume that the internal-app setup covers those requirements.

## Try a Guided Test Drive

Complete the project and org setup in this topic before you start a test drive. In Claude Code, enter:

> Give me a guided walkthrough of building a Service help agent.

When the Salesforce Development plugin recommends the Salesforce Test Drive companion plugin, review its source and capabilities and approve the installation. Run `/reload-plugins`, enter `continue`, and select **Service Help Agent** when prompted.

Alternatively, run `/salesforce-test-drive:start` to begin the workflow directly.

Before the test drive starts, the Salesforce Test Drive plugin checks the connected org for required tools, licenses, permissions, and API support. If you install a required plugin during the workflow, run `/reload-plugins`, rerun `/salesforce-test-drive:start`, and select **Service Help Agent** again.

The Salesforce Test Drive plugin builds and deploys a draft Service help agent. Preview the agent from your Salesforce DX project. Publishing or activating the agent and connecting it to a website messaging channel remain manual steps.

After deployment, test both expected and out-of-scope behavior. For example, ask: "What's your return policy?" and "What's the weather like today?"

Salesforce Test Drive supports guided workflows in Claude Code and Codex. In Codex, ask to start a Salesforce Test Drive or select its start workflow from the `$` skill list. Approve each companion-plugin installation, start a new Codex session, and ask to resume the drive. See the [Test Drive README](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-test-drive/README.md).

For broader Agentforce development workflows, review [Agentforce ADLC](https://github.com/forcedotcom/sf-skills/tree/main/plugins/builder/agentforce-adlc). Verify its prerequisites before installation. Codex can recommend and install its packaged skills; its Claude Code agents and guardrails hooks remain specific to Claude Code.

## Get Proactive Plugin Recommendations

The Salesforce Development plugin recommends relevant uninstalled Salesforce plugins from project signals and strong task matches. For example, Lightning Web Component files can trigger a recommendation for `experience-lwc`.

Discovery can also recommend and install `service-omni` and `education-cloud`. Try "Configure Omni-Channel routing for Cases" or "Generate academic years, semester terms, and sessions." Review the plugin's requirements and approve installation. In Claude Code, `/salesforce-development:plugin-install PLUGIN_NAME` starts the installation workflow; replace `PLUGIN_NAME` with `service-omni` or `education-cloud`, then run `/reload-plugins` and enter `continue`.

Recommendations also cover Consumer Goods tasks such as TPM accruals, TPE analytics, Data Cloud exports, and sync setup. For initial Agentforce for IT Service setup, the plugin can recommend `service-itsm` to enable and validate Studio, configure Employee and Fulfiller agents, assign ITSM permissions, and grant agent runtime access. Review each companion plugin's requirements and approve installation before continuing.

The plugin can recommend the `dx-packaging` companion. Recommendations cover managed-package post-install setup, subscriber push upgrades, and the 2GP cutover for a converted 1GP managed package. To find a match in Claude Code, run `/salesforce-development:discover plugins` with a description of your packaging task. Review the recommendation and approve installation before continuing.

Prompt matching uses your own task words. File paths, URLs, IDE notices, and system reminders don't supply matching evidence. English catalog requests with emoji remain eligible; requests containing non-ASCII letters or combining marks abstain from catalog matching. If a recommendation doesn't appear, describe the task in English or browse the available plugins manually.

The plugin doesn't install recommendations automatically. Review the source and capabilities. Then approve one installation at a time. In Claude Code, run `/reload-plugins` and enter `continue`. In Codex, confirm installation, start a new session, and resubmit your task. Check each companion plugin's README for client-specific capabilities and requirements.

For manual discovery in Claude Code, run `/salesforce-development:discover plugins SEARCH_TEXT`, replacing `SEARCH_TEXT` with your task. It ranks matches without installing anything. In Codex, ask the agent to find a Salesforce plugin for your task. Check the [Salesforce marketplace manifest](https://github.com/forcedotcom/sf-skills/blob/main/.claude-plugin/marketplace.json) for available plugins, and each plugin's README for Codex support. Each plugin's Codex manifest determines its available components; Claude Code agents and hooks aren't automatically carried over. Check the plugin's documented workflow limits before use.

### Adjust Recommendations and Presentation

In Claude Code, run `/salesforce-development:plugin-recommendations status` to check the current setting. Use `on` or `off` to enable or disable matching. For example:

```text
/salesforce-development:plugin-recommendations set standard
```

Set sensitivity to `low`, `standard`, or `high`, or a custom threshold from `1.0` through `10.0`. High sensitivity and lower custom thresholds show more recommendations. Low sensitivity and higher thresholds require stronger matches. Turning recommendations off also disables matching through `/salesforce-development:discover plugins`.

At session startup, the plugin shows a notice when recommendation sensitivity differs from `standard` or recommendations are off. The notice identifies the setting, its source, and how to reset it. It appears inside Salesforce projects in Claude Code and Codex. Presentation mode `off` hides the notice.

To save sensitivity for the current project in Claude Code, use:

```text
/salesforce-development:plugin-recommendations --project set low
```

Saved project and all-project preferences are shared by Claude Code and Codex. A project preference overrides the all-project preference. Use `status` to see which setting is in effect. Use `on --project` to remove the project's override and return to the inherited setting.

In Codex, ask the agent to save a recommendation preference for this project, such as `plugin-recommendations --project set low`. Saving preferences writes under `~/.sf/`, outside the workspace sandbox. If the sandbox blocks the write, review the requested escalation and approve it to save the setting. Checking status only reads the setting.

For Codex CLI, you can also set `SF_PLUGIN_MATCH_SENSITIVITY` to `off`, `low`, `standard`, `high`, or a number from `1.0` through `10.0` in the launch environment. This setting overrides saved preferences. Claude Code's install-time recommendation option has no Codex equivalent.

Presentation modes are separate from recommendation settings. `full` shows ambient output, `plain` reduces it, and `off` hides it. Presentation mode `off` also hides plain-language status, journey, and capability-overview responses. It doesn't disable matching, explicit slash commands, or safety messages. Saved `compact` settings map to `plain`. See the [configuration reference](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/docs/configuration.md) for settings and precedence.

In Codex, set `SF_PLUGIN_UI_MODE=full`, `plain`, or `off` in the launch environment, then start a new session. This takes precedence over other presentation settings; Claude Code's configuration UI settings aren't automatically transferred to Codex.

## Adjust Skills-First Enforcement

Skills-first routing directs tasks to the Salesforce skill that owns the workflow. In Claude Code, the default `enforce` mode blocks four raw CLI operations until the owning skill runs: `sf data query`, `sf project retrieve`, `sf apex run test`, and `sf project generate manifest`.

To change this behavior, set `SF_PLUGIN_SKILLS_FIRST` in the launch environment or use the **Skills-first enforcement** plugin option in Claude Code:

- `enforce`: Block the four operations until the owning skill runs. This is the default.
- `advisory`: Show a warning and allow the raw CLI operation.
- `off`: Silence skills-first advice for installed skills.

The environment variable takes precedence over the plugin option. An invalid value uses `enforce`. These modes do not disable deployment and deletion checks or plugin installation controls.

Claude Code preserves loaded skills when you resume the same session with `claude --resume`. A new session, `/clear`, or compaction resets the record. Only skills loaded with their `salesforce-development:`-qualified names count.

Codex uses advisory skills-first routing. Set `SF_PLUGIN_SKILLS_FIRST=off` in its launch environment to silence that advice. Codex does not read the Claude Code plugin option. After changing the variable, quit all Codex sessions so its background process restarts with the new environment.

At session startup, the plugin shows a notice when the mode differs from `enforce`, unless presentation mode is `off`. The notice names the configuration source. In Codex, it reports the environment variable.

## Check Project Status and Discover Available Capabilities

In Claude Code, use discovery commands to find your next development steps, see installed capabilities, find a specialized plugin, or check supported org features.

- Run `/salesforce-development:discover where` or `/salesforce-development:discover journey` to see ranked next-step hints across the Connect → Project → Build → Test → Deploy → Observe journey.
- Run `/salesforce-development:discover overview` to see installed and available capabilities.
- Run `/salesforce-development:discover plugins SEARCH_TEXT` to rank matching uninstalled plugins without installing them. Replace `SEARCH_TEXT` with a feature or task.
- Run `/salesforce-development:discover features --target-org ORG_ALIAS` to inspect supported org features. Replace `ORG_ALIAS` with your org's alias.

The plugin derives ranked next-step hints from live project and org facts and recorded successful actions. It doesn't infer completion from the conversation. Run `/salesforce-development:discover journey inspect` to review recorded activity, or `/salesforce-development:discover journey reset` to reset recorded history after confirmation. Hints derived from current project and org facts can still appear after a history reset.

For help with recommendations, plugin loading, or authentication, see [Troubleshoot the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/troubleshoot-salesforce-development.md).
