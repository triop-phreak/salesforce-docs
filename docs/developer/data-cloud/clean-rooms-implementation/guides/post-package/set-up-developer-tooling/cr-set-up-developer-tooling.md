---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 314776fd3079495c0404da620c21f5c80fa0bb785d795527393d2ea4b0126018
title: Set Up Developer Tooling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/set-up-developer-tooling/cr-set-up-developer-tooling.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-set-up-developer-tooling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad87413b64437257c3501aaee9b714fbb6fb12ebc98f444eddda2fb8d9e84a9b
products:
  - Data 360
---
# Set Up Developer Tooling

Configure the namespace, Dev Hub, and command-line tools that you use to create managed package versions.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed      |                                                             |
| ---------------------------- | ----------------------------------------------------------- |
| To set up developer tooling: | System Administrator or Data Cloud Architect Permission Set |

## Register a Namespace in the Builder Org

Register a namespace prefix for the managed package that contains your data kit. A namespace is a unique prefix that Salesforce adds to managed package components. It distinguishes your components from components in other packages and supports package versioning and upgrades.

**important:** Complete this task before you build the data kit. You can't change a namespace after you register it.

1. Log in to the builder org.
2. From Setup, enter `Package Manager` in the Quick Find box, and then select **Package Manager**.
3. Next to Namespace Settings, select **Edit**.
4. Create a namespace prefix of 15 characters or fewer.
5. Select **Review**, and then select **Save**.

Salesforce adds the prefix to all data kit components. Use a short prefix that identifies your company or product, such as `acme`. You don't need to add a package when you register the namespace.

See also: [Create and Register Your Namespace for Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp_create_namespace.htm).

## Turn On Dev Hub in the Packaging Org

Turn on Dev Hub and second-generation managed packages in the packaging org. With Dev Hub turned on, the org owns and versions your package. You can't complete this task until the D360 Ecosystem Team activates the required permissions.

1. From Setup, enter `Dev Hub` in the Quick Find box, and select **Dev Hub**.
2. Select **Enable Dev Hub**.
3. Select **Enable Unlocked Packages and Second-Generation Managed Packages**. This setting is on the same page. Don't skip it.
4. Select **Save**.

See also: [Select and Enable a Dev Hub](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm).

## Link the Namespace to the Dev Hub

Link the builder org namespace to the packaging org Dev Hub. The Dev Hub can create a managed package only for a namespace that it owns.

**note:** Without this task, `sf package create` fails with this error: `Error (INVALID_INPUT): The specified namespace is not owned by the dev hub.`

1. Log in to the packaging org.
2. From the App Launcher, find and select Namespace Registry. Namespace Registry is in the App Launcher, not in Setup.
3. Select **Link Namespace**.
4. Authenticate to the builder org, and select **Allow**.
5. Confirm that the namespace appears in the Namespace Registry list.

See also: [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-reg-namespace.html).

## Install Salesforce CLI

Install the command-line tool that you use to authenticate orgs and manage the package.

**note:** Skip this task if Salesforce CLI version 2 or later is installed.

1. Go to [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).
2. Download and run the installer for your operating system.
3. In a POSIX-compatible shell, verify the installed version.

   ```bash
   sf --version
   ```

Confirm that the output identifies `@salesforce/cli` version 2 or later. If `sf` isn't available or only the `sfdx` command works, install the current Salesforce CLI.


Use macOS Terminal, Linux Bash, Windows Subsystem for Linux, or Git Bash. The commands in this guide don't run unchanged in Windows Command Prompt or native PowerShell.


## Authenticate Your Orgs in Salesforce CLI

Connect Salesforce CLI to the builder, packaging, and test orgs by using the aliases in your environment tracker. Later commands use these aliases to target the correct org.

1. Run these commands. Log in from each browser window that opens.

   ```bash
   sf org login web --alias builder-org
   sf org login web --alias packaging-org
   sf org login web --alias test-org
   ```

2. Verify authentication.

   ```bash
   sf org list auth
   ```

3. Confirm that `builder-org`, `packaging-org`, and `test-org` appear in the list.

You're done when the namespace appears in the Namespace Registry, `sf --version` returns version 2 or later, and all three aliases appear in `sf org list auth`.
