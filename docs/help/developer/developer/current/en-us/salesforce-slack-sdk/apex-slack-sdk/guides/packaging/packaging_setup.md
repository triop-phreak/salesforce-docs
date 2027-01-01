---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc8bba0abc6489987da360a3c72bfa12fafe262b6afe92f209d7a50d61db53cd
title: Package a Slack App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/packaging/packaging_setup.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/packaging_setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b47b6018645d956e964c59318acabd89f13146f7974bd3277663050dec5bfdf
products:
  - Slack
---
# Package a Slack App

You can package a Slack app using first-generation managed packages (1GP) or second-generation packages (2GP). With 2GP, your version control system is the source of truth for the metadata in your package. Contrastingly for 1GP, the packaging org is the source of truth for the metadata in your package. See [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

We recommend using 2GP to package and distribute Slack apps. The rest of the article discusses how you can use 2GP, which uses a scratch org during the package generation process. Enable Dev Hub in your org so you can create and manage scratch orgs and 2GPs.

**important:** Packaging and distribution of Slack Apps is available only after the beta phase is complete. Users operating under the beta agreement can't package and distribute Slack apps using the Apex SDK.

Users can package in beta after the Slack and Slack Apex Terms of Service are accepted.

To generate a package, use these orgs.

- A Dev Hub org with the Slack Packaging org permission enabled
- A scratch org (associated with your Dev Hub org), which you use to create the actual package
- A Developer Edition org with a namespace, which you link to the Dev Hub org

The rest of this article discusses the steps in detail.

## Prerequisites

The steps discussed in this article assume that you have [set up your development environment](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/setup-your-env.md).

## Create a Developer Edition Org

Creating a Developer Editiong org enables you to reserve a namespace.

1. To set up your second-generation packaging, **create a Developer Edition org and a namespace**. If you don't already have a Developer Edition org, [sign up for a new org](https://developer.salesforce.com/signup). This org is separate from your Dev Hub org.

2. Using the Developer Edition org, [create your namespace](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_namespace.htm). We recommend that you use a single namespace for your 2GP packages.

**note:** You can't change a namespace or reuse it after you register it. If you're registering a namespace for testing purposes, choose a disposable namespace. Don't choose one that you want to use in the future for a real use case.

## Configure Your Dev Hub Org

1. Before you can package a Slack app, you must [create a dev hub org and enable the user permissions](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/setup-your-env.md).

**note:** Contact Salesforce to enable the Slack Packaging org perm in your Dev Hub org. Users operating under the pilot agreement can't currently package a Slack app.

2. In Setup, ensure that Dev Hub and Second-Generation packages are enabled in your org.
3. [Enable Slack for Salesforce](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/enable-beta.md) by accepting the Beta Terms of Service.
4. [Link the namespace](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm) that you created in your Developer Edition org in the previous step to your Dev Hub.

**tip:** If you see an invalid client ID error when logging in to the Developer Edition org, wait 15–20 minutes for the new namespace to propagate.

## Create an SFDX Project

1. To create an SFDX project, run this command.

   ```bash
   sf project generate --name <project_name>
   ```

2. In a terminal, navigate into the project directory.

   ```bash
   cd <project_name>
   ```

3. Open the project in VS Code with `code .`.

4. Update `sfdx-project.json`.

   ```bash
   // Use the namespace from the Developer Edition org that you created
   "namespace": "<your-namespace>",
   "sourceApiVersion": "54.0",

   // Use the my.salesforce format of the URL, not the lightning format.
   // For example, https://devhub-dev-ed.my.salesforce.com
   "sfdcLoginUrl": "https://<org_with_devhub_configured>"

   ```

5. Add files to project for packaging.

## Create a Slack App

Add Apex classes, view definitions, and a Slack app to your `force-app` folder in your project. See the [project structure](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/build/project-structure.md). Or copy the files from one of these resources. We recommend that you start from a few basic files and then add more after the package is successfully created.

- [Sample Apex SDK for Slack App](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/setup-install-app.md)
- [Deploy a Slack App](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/run-deploy.md)

## Create the Package

First, run `sf org list` to find the Dev Hub alias you've already authorized SFDX to. You need the alias for this step. Note that the Dev Hub alias is different from your scratch org alias. Using a scratch org alias to create a package returns an error. In this case, the alias to note is `devhub`.

```bash
sf org list
   Type    Alias          Username                     Org ID             Status                Expires
 ─ ─────── ────────────── ──────────────────────────── ────────────────── ───────────────────── ──────────
   DevHub  devhub         user@slack.na128.de          00D3y000001qyUAEAZ Connected
🍁 Scratch scratchorg     test-1uro@example.com        00D0t000000M3d6EAX Active                2024-01-17

Legend:  🌳=Default DevHub, 🍁=Default Org      Use --all to see expired and deleted scratch orgs
```

To create the package, run this command.

```bash
sf package create --name <YourPackageName> --path force-app --package-type Managed --target-dev-hub <YourDevHubAlias>
```

**note:** You can’t change the package namespace or package type after you create the package.

- `package create` creates a package. See [Help for package create](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_package_commands_unified.htm#cli_reference_package_create_unified).
- `--name` sets a name for your package. It must be unique within your namespace.
- `--path` refers to the path to the directory that contains the contents of the package.
- `--package-type` is the package type for the package. We use `Managed` to enable the package to be distributed on AppExchange. Alternatively, an `Unlocked` package is suitable for internal business apps.
- `--target-dev-hub` sets a username or alias for the target Dev Hub org. It overrides the default Dev Hub org.

## Create the Package Version

This step [generates a package version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_pkg_ver.htm), which is a fixed snapshot of the package contents and related metadata. The package version enables you to track your changes each time you release or deploy.

To create the package version, run this command.

```bash
sf package version create --package <YourPackageName> --installation-key-bypass --target-dev-hub <YourDevHubAlias> --wait 10 --definition-file config/project-scratch-def.json --codecoverage
```

- `package version create` creates the package version based on the scratch definition file `config/project-scratch-def.json`
- `--installation-key-bypass` bypasses the installation key requirement, enabling anyone to install your package. To enforce the installation key requirement, replace `--installation-key-bypass.` with `--installation-key yourkeyhere`. See installation key usage at [Help for package version create](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_package_commands_unified.htm#cli_reference_package_version_create_unified).
- `--target-dev-hub` sets a username or alias for the target Dev Hub org. It overrides the default Dev Hub org.
- `--wait` sets a wait time in minutes to run the command in non-asynchronous mode. If the package version is created within the time, the `sfdx-project.json` file is automatically updated with the package version information. If not, you must manually edit the project file. See [Generate a Package Version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_pkg_ver.htm).
- `--codecoverage` promotes a package version to released. The package must meet the code coverage requirements.

After the package is successfully created, you receive an install URL for the new package.

**tip:** Creating a package version can be a long-running process, depending on the package size and other variables. View the status and monitor progress using this command: `sf package version create report --package-create-request-id 08cxx00000000YDAAY`. The package create request ID starts with `08c`.

## Install the Package

Log in to the org where you want to install the package. You can install it in one of these orgs.

- Your Dev Hub org
- A new org
- A scratch org (with a different SFDX project)

## Update Your Package

To modify your package with new or updated files, create a package version. After making the changes you need in your project, rerun the step in [Create the Package Version](#create-the-package-version).

## See Also

- [First-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/sfdx_dev_build_release.htm)
- [Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm)
