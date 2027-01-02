---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df54697965c6a10324100cfc174d4351254be8778db4241d942a5221dcc7e13a
title: Develop in Non-Scratch Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-sfdx-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-sfdx-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8da4f8dacf528e125243ad3682c54a06680c157cbbde48879a55c76f619bf4
products:
  - Salesforce Platform
---
# Develop in Non-Scratch Orgs

You can deploy Lightning web components source code to non-scratch orgs. In these orgs, metadata changes aren’t tracked, so you deploy all the specified metadata instead of only what's changed. You can also retrieve code from these orgs.

**note:** Before you create a component, see [Set Up an Editor, Linter, and Org](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md) and [Install the Salesforce CLI](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-cli.md).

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

**note:** Lightning Web Security provides additional ESLint rules. For more information, see [Install ESLint Rules for Lightning Web Security](https://developer.salesforce.com/docs/platform/lwc/guide/security-lwsec-tools-lint.html).


## Create a Lightning Web Component

Create Lightning web components in the `force-app/main/default/lwc` folder.

In VS Code, press Command + Shift P, enter `sfdx`, and select **SFDX: Create Lightning Web Component**.

You can also run this command from the command line.

```bash
sf lightning generate component --type lwc -n myComponent -d force-app/main/default/lwc
```

## Deploy Source to an Org

You’re ready to deploy new source code, including Lightning web components, to your org for testing. Save your code first!

When you deploy source code to an org, the entire path that you specify is deployed.

Run this command from the command line.

```bash
sf project deploy start -d <PATHTODEPLOY> -o <ORGUSERNAME>
```

This example deploys the root directory of a Salesforce DX project to an org with the username `example@force.com`.

```bash
sf project deploy start -d force-app -o example@force.com
```

## Retrieve Source from an Org

Run this command from the command line.

```bash
sf project retrieve start -d <PATHTORETRIEVE> -o <ORGUSERNAME>
```

## Lather, Rinse, Repeat

To see changes in Salesforce, deploy source code to your org and hard refresh the browser.

**See Also**

- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/)
- [Salesforce DX Developer Guide: Develop Against Any Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_develop_any_org.htm)
