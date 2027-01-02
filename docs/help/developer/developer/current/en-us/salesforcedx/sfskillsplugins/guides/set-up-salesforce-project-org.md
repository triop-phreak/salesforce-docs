---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa7110dfbd033b75f06c2ee393fb341a6b644d8dfed272a1ce66e11e0268add
title: Set Up a Salesforce DX Project and Development Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/set-up-salesforce-project-org.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/set-up-salesforce-project-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d4ad81c633a210968ec5ca5e24b251a3063d78a914ef52ba4536a15e68a78e
products:
  - Salesforce Platform
---
# Set Up a Salesforce DX Project and Development Org

Prepare the project and org context that the Salesforce Development plugin uses to build, test, and deploy. [Install the plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md) before you begin.

## Open or Create a Salesforce DX Project

Use a Salesforce DX project so the plugin can identify your project configuration and source files. If you already have a project, navigate to its directory in a terminal. Otherwise, create one and navigate to it:

```bash
sf project generate --name my-project
cd my-project
```

For a template-based project, ask the agent to help choose a template with `sf template generate project`. Review the template and destination before creating files.

## Authorize a Default Salesforce Org

Use a Developer Edition org or sandbox for development. Create a scratch org only if you have a Dev Hub and want an isolated development environment.

From your project directory, authorize a default Salesforce org so the plugin knows where to run commands and deploy changes:

```bash
sf org login web --alias my-org --set-default
```

For a sandbox, include `--instance-url` with your sandbox's My Domain URL. If you've already authorized the org, set it as this project's default, replacing `my-org` with its alias:

```bash
sf config set target-org=my-org
```

Verify the active org from the same project directory:

```bash
sf config get target-org
sf org list
```

In Codex, the adapter binds the session to this project and one explicit org. It uses matching `SF_TARGET_ORG` or `SFDX_TARGET_ORG` values, or the project's default org configuration. It doesn't fall back to a global default. Resolve missing or conflicting targets before continuing. See [Project and Org Context](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md#project-and-org-context).

Next, [build, test, and deploy with the Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md).
