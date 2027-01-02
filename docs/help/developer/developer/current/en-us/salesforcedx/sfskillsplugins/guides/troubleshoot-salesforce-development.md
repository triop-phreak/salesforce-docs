---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2283954c87afde4caea62887458009c12d7dd261b3a7a76af104148f3461de
title: Troubleshoot the Salesforce Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/troubleshoot-salesforce-development.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/troubleshoot-salesforce-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25721c93b22dbb904af04aadd7d9cf0ccaa8f3ae772bcd36e387b2f5782e9a20
products:
  - Salesforce Platform
---
# Troubleshoot the Salesforce Development Plugin

Use these solutions to resolve common Salesforce Development plugin issues.

## Plugin Recommendations Don't Appear

Confirm that you're in a Salesforce DX project. In Claude Code, run `/salesforce-development:plugin-recommendations status`. If recommendations are off, run `/salesforce-development:plugin-recommendations on` to restore matching.

To search manually, run `/salesforce-development:discover plugins SEARCH_TEXT`, replacing `SEARCH_TEXT` with your task. In Codex, ask the agent to inspect the recommendation settings and project context or find a companion plugin.

If recommendations appear too often or not often enough, [adjust recommendation sensitivity](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md#adjust-recommendations-and-presentation). To browse manually in Claude Code, turn recommendations off and use `/plugin`. Turning recommendations off also disables matching through `/salesforce-development:discover plugins`.

In Codex, check the effective recommendation setting before changing it. A launch-environment setting overrides saved preferences, and a project preference overrides the all-project setting. If saving a preference is blocked, the command requests an escalated retry because it writes under `~/.sf/`, outside the workspace sandbox. Claude Code's install-time recommendation option doesn't configure Codex.

If installation reports that the coding client is unclear or that client selectors conflict, review the diagnostic and use the manual installation instructions for your intended client. A plugin enabled in Claude Code isn't necessarily installed in Codex. After installation, start a new session in the intended client.

## Recommendation Preferences Can't Be Saved

The plugin limits its saved recommendation preferences to 64 KB. If a save exceeds that limit, it reports a capacity error and preserves the existing settings.

Ask the agent to prune recommendation settings for project folders that no longer exist. Cleanup requires your explicit request and preserves settings for existing folders, inaccessible paths, and all projects. In Codex, review the sandbox escalation needed to write under `~/.sf/`.

To remove the override for an existing project in Claude Code, run `/salesforce-development:plugin-recommendations on --project` from that project. The project then inherits the all-project setting.

## A Newly Installed Plugin or Skill Is Unavailable

In Claude Code, run `/reload-plugins`. In Codex, start a new session after installation or settings changes and resubmit your task. Review installation and permission prompts before approving them.

## Codex Command Skills Are Missing

Use Codex CLI 0.145.0 or later. Repeat `codex plugin add salesforce-development@salesforce` to refresh a plugin installed with an older client, then start a new session. Codex converts the plugin's commands into skills during installation. Ask for the workflow in plain language or select it from the `$` skill list.

## Org or MCP Authentication Fails

From your project, run `sf config get target-org` to check its configured target and `sf org list` to check authorized org connections. If authentication expired, use `/salesforce-development:login` in Claude Code, or reauthorize with Salesforce CLI and retry. In Codex, resolve missing or conflicting project targets before continuing.

When an org token expires, the plugin attempts to refresh it and retries once. For an inactive org, retries are bounded and subject to a cooldown. If authentication still fails, confirm the selected org and reauthorize before retrying the workflow.

Older setup instructions can refer to the removed `salesforce-api-context` connection. Check your installed manifest and the [plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md) before treating its absence as an authentication failure or adding it manually.

## Optional Metadata Grounding Isn't Connected

A grounding warning doesn't prevent ordinary development. Confirm that Salesforce Catalog is provisioned in the selected org and that **metadata-grounding** is activated in **MCP Servers** in Setup. Check network or VPN access if the warning continues. A local installation command doesn't fix org activation or provisioning. See [Optional Metadata Grounding](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md#optional-metadata-grounding).

The discovery workflow can fall back to name and label matching when grounding isn't available. Review which method was used; a missing tool, access error, or failed connection doesn't establish that no matching metadata exists.

## Headless 360 Tools Are Unavailable

Confirm both local enablement and activation in the selected org, then start a new session. A disabled local preference doesn't prove that the org server is inactive. Follow [Headless 360 Setup](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md#headless-360-setup) for the client-specific steps.

In Codex, if a plugin update leaves the launcher reporting that setup is required, ask the agent to enable Headless 360 again to refresh its registered plugin location. A network-policy denial means the status check was blocked; it doesn't establish an authentication or org-permission failure. Report endpoint reachability separately from whether the client exposes the tools.

## Apex or SOQL Diagnostics Are Unavailable

The `salesforce-lsp` server provides early Apex diagnostics and SOQL validation. It doesn't replace compilation, tests, or Salesforce CLI verification. If an MCP tool is unavailable or access is denied, use the CLI or packaged references rather than repeatedly retrying the unavailable tool.

For server configuration, Codex credential-access limits, and optional tools, see [MCP Servers and Project Context](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md).

## A Demo Org Requests Production Confirmation

Demo-partition orgs with hostnames matching `*.demo.my.salesforce.com` are classified as trial orgs. Deploys to those orgs don't require production confirmation. If a demo org still requests it, check your installed plugin version and confirm the selected org's hostname before retrying. Production orgs still require confirmation.

## A Deployed App Is Unavailable

For a Lightning app or custom tab, confirm that the intended user has app and tab
visibility, object access, and field access. Review the app's permission set before
assigning it, then open the app through the App Launcher.

For an internal React app, open the generated app from the App Launcher. It opens
on the Salesforce app domain; a Lightning app URL isn't a substitute for the React
app route. Check the [Multi-Framework setup requirements](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html)
and generated app permissions if the launch fails.

## Destructive Deployment Requests Production Confirmation

If the deployment gate is missing or cannot determine the org type, the destructive-deployment workflow asks for production confirmation. A missing Python 3 runtime can cause an unknown org type. Review the target org and proposed deletions before you confirm. Restore the plugin prerequisites if the gate is unavailable.

## Console Windows Appear on Windows

Update the plugin if hooks open visible `cmd.exe` windows when sessions start, end, or clear. The published fix suppresses these windows for CLI calls from hooks and the telemetry sender. Codex hook support still requires a POSIX host with Bash and Python.
