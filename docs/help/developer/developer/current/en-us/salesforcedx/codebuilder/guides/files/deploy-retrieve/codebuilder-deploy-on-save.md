---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ca7f71a4f255364d191b0c9be8fddef09fa802785a8f8a95dccfed04490dcf1
title: Deploy On Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/deploy-retrieve/codebuilder-deploy-on-save.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-deploy-on-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e47342ddca94a31ba017897d198ac124be3351eb4372e9feca4080361f18967f
products:
  - Agentforce
---
# Deploy On Save

Whenever you save a local source file, you can enable immediate deployment of the changes to your default org. This feature can be useful while you're rapidly itertating code or trying to debug an Apex class.

To enable deploy on save, you can:

- Add `"salesforcedx-vscode-core.push-or-deploy-on-save.enabled": true` to the `.vscode/settings.json` file.
- Or update Workspace settings:
  - Select **File** > **Preferences** > **Settings** (Windows or Linux) or **Code** > **Preferences** > **Settings** (macOS).
  - Under Salesforce Core Configuration, select `Push-or-deploy-on-save: Enabled`.

**note:** We recommend that you enable deploy on save at a project level (Workspace settings) rather than globally on all Salesforce projects you work on (User settings). While working on large sandboxes, be mindful of enabling deploy on save to avoid inadvertently overwriting changes by other developers.

## How it Works

When you enable deploy on save for your project:

- At a given time, only one deployment runs.

- Any files that are saved while a deployment is running are added to a deployment queue.

- When the current deployment completes, a new one that contains the queued files starts. This process minimizes the number of deployments and improves performance.

- If there isn’t an active deployment and no files are queued for deployment, a file save triggers an immediate deployment.

If you enable deploy on save while working against a source-tracked org, every time you save a file, **SFDX: Push Source to Default Org** is initiated and runs `project:deploy:start` under the hood. For non-source-tracked orgs, every file save initiates **SFDX: Deploy Source to Org**, which runs `force:source:deploy`.

## Detect Conflicts At Sync

Check the setting, **File** > **Preferences** > **Settings** (Windows or Linux) or **Code** > **Preferences** > **Settings** (macOS)> **Salesforce Core Configurations** `Detect Conflicts At Sync` to enable conflict detection for all deploy commands executed from VS Code.


## See Also

[Detect Conflicts on Deploy](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-detect-conflicts.md)
