---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea81cd3ab3a91c38f02213c3242d2221877689f48d26f2ff34b779ab4ceb6c61
title: Develop in Scratch Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-sfdx-scratch-org.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-sfdx-scratch-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d7af65ecc2c9c3a732197a739dcd5aa41e248edf9210ab5639eb289e80413b7
products:
  - Salesforce Platform
---
# Develop in Scratch Orgs

You can develop Lightning web components in scratch orgs. Scratch orgs are short-term Salesforce environments that you can spin up to work on a feature. Pushing to a scratch org includes only files that have changed.

**note:** Before you create a component for a scratch org, see [Set Up an Editor, Linter, and Org](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md) and [Install the Salesforce CLI](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-cli.md).

## Create a Salesforce DX Project

A Salesforce DX project has a specific structure and a configuration file that identifies the directory as a Salesforce DX project.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create Project**.

You can also run this command from the command line.

```bash
cd PATH/TO/YOUR/SFDX/PROJECTS
sf project generate --name MyLWC
cd MyLWC
```

## Install, Configure, and Run Linting

ESLint is a program that runs in the background and looks for problems as you code. It analyzes your code against a set of rules. These linting rules can include best practices, guard rails, and errors. You can configure the linting rules for your project. If code breaks a rule, a squiggly line appears below the code. Mouse over the code to see the rule and a suggested fix.

1.  To install the [ESLint rules for Lightning Web Components](https://github.com/salesforce/eslint-plugin-lwc), run this command in your Salesforce DX project directory.

    ```bash
    npm install
    ```

    If you have issues, verify that the project’s `package.json` file matches the [salesforcedx-templates `package.json` file](https://github.com/forcedotcom/salesforcedx-templates/blob/master/src/templates/project/package.json). For example, the `.eslintignore` file is no longer needed and has been superseded by the `"lint": "eslint **/{aura,lwc}/**/*.js"` script in `package.json`. The script runs linting only for the JS files under the `lwc` and `aura` folders.

2.  There are three configuration levels for linting. Check out the [eslint-config-lwc](https://github.com/salesforce/eslint-config-lwc) README and choose the configuration that matches your coding needs. In your project, set the configuration level in the `/force-app/main/default/lwc/.eslintrc.json` file.

    If your project doesn’t have the file, copy it from [salesforcedx-templates](https://github.com/forcedotcom/salesforcedx-templates/blob/main/src/templates/project/lwc.eslintrc.json) and paste it in the `/force-app/main/default/lwc` folder.

3.  To run linting, you must have at least one Lightning web component in your project.

    ```bash
    npm run lint
    ```

**note:** Lightning Web Security provides additional ESLint rules. For more information, see [Install ESLint Rules for Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools-lint.html).

## Enable Dev Hub in Your Org

A dev hub is the main Salesforce org that you and your team use to create and manage your scratch orgs.

1.  From Setup, enter `Dev Hub` in the Quick Find box and select **Dev Hub**.

    If you don't see Dev Hub in the Setup menu, make sure that your org is one of the supported editions.

2.  To enable Dev Hub, click **Enable**. After you enable Dev Hub, you can’t disable it.

For more information, see [Salesforce DX Setup Guide: Enable Dev Hub in Your Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm).

## Authorize Your Dev Hub

Before you can create a scratch org, authorize your Dev Hub org. Running this command opens a browser to the Salesforce login page. Enter your Dev Hub username and password. Authorize only once, not every time you work on your project.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Authorize a Dev Hub**.

You can also run this command from the command line.

```bash
sf org login web -d -a LWC-Hub
```

“LWC-Hub” is an alias for the Dev Hub org that you can use in other Salesforce CLI commands. You can create any alias that you like.

## Create a Default Scratch Org

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create a Default Scratch Org**.

You can also run this command from the command line.

```bash
sf org create scratch -s -f config/project-scratch-def.json -a "LWC"
```

“LWC” is an alias for the scratch org that you can use in other Salesforce CLI commands. You can create any alias that you like.

To create a scratch org, specify a scratch org definition file. This example uses the default scratch org definition file, `project-scratch-def.json`.

**tip:** Beginning in Winter ’23, [Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) is enabled by default in new orgs, including scratch orgs. For more information see [Enable and Disable LWS in Scratch Orgs](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable-scratch-orgs.html)

## Create a Lightning Web Component

Create Lightning web components in the `force-app/main/default/lwc` folder.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create Lightning Web Component**.

You can also run this command from the command line.

```bash
sf lightning generate component --type lwc -n myComponent -d force-app/main/default/lwc
```

## Push Source to the Scratch Org

You’re ready to push new source code, including Lightning web components, to your scratch org for testing. Remember to save your code before you push.

When you push source code to a scratch org, only files that have changed are pushed.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Push Source to Default Scratch Org**.

You can also run this command from the command line.

```bash
sf project deploy start
```

## Pull Source from the Scratch Org

You can also run this command from the command line.

```bash
sf project retrieve start
```

## Open the Scratch Org

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Open Default Scratch Org**.

You can also run this command from the command line.

```bash
sf org open
```

## Lather, Rinse, Repeat

To see changes in Salesforce, push source code to your org and hard refresh the browser.

**See Also**

- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/)
- [Salesforce DX Developer Guide: Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs.htm)
