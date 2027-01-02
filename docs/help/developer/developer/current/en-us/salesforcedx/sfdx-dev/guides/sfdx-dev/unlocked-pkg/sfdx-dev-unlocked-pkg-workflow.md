---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 770281c174e835b95da8afb56f4ad42e7a30754437cbd4bbf1d6758a0058062e
title: Workflow for Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-workflow.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1349f1a67b22b255d8c131274bc3198f88d8fc1fb34d51c4ffb352fdf96cfa2
products:
  - Salesforce Platform
---

# Workflow for Unlocked Packages

You can create and install an unlocked package directly from the Salesforce command line.

Review and complete the steps in [Before You Create Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-before.md) before starting this workflow.

The basic workflow includes these steps. See specific topics for details about each step.

1.  Create a DX project.

    ```nolang
    sf project generate --output-dir expense-manager-workspace --name expenser-app
    ```

2.  Authorize the Dev Hub org, and create a scratch org.

    ```nolang
    sf org login web --set-default-dev-hub --alias MyDevHub
    ```

    When you perform this step, include the `--set-default-dev-hub` option. You can then omit the Dev Hub username when running subsequent Salesforce CLI commands.

    **tip:** If you define an alias for each org you work with, it’s easy to switch between different orgs from the command line. You can authorize different orgs as you iterate through the package development cycle.

3.  Create a scratch org and develop the package. You can use VS Code and the Setup UI in the scratch org to build and retrieve the pieces you want to include in your package. Navigate to the expenser-app directory, and then run this command.

    ```nolang
    sf org create scratch --definition-file config/project-scratch-def.json --alias MyTestOrg1 --duration-days 30
    ```

4.  Verify that all package components are in the project directory where you want to create a package.
5.  From the Salesforce DX project directory, create the package.

    ```nolang
    sf package create --name "Expense Manager" --path force-app
    --package-type Unlocked
    ```

6.  Review your sfdx-project.json file. The CLI automatically updates the project file to include the package directory and creates an alias based on the package name.

    ```nolang

    {
       "packageDirectories": [
          {
             "path": "force-app",
             "default": true,
             "package": "Expense Manager",
             "versionName": "ver 0.1",
             "versionNumber": "0.1.0.NEXT"
          }
       ],
       "namespace": "",
       "sfdcLoginUrl": "https://login.salesforce.com",
       "sourceApiVersion": "59.0",
       "packageAliases": {
          "Expense Manager": "0Hoxxx"
       }
    }
    ```

    Notice the placeholder values for `versionName` and `versionNumber`.

    Specify the features and org settings required for the metadata in your package using an external .json file, such as the scratch org definition file. You can specify using the `--definition-file` flag with the `sf package version create` command, or list the definition file in your sfdx-project.json file. See: [Project Configuration File for Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-config-file.md)

7.  Create a package version. This example assumes the package metadata is in the force-app directory.

    ```nolang
    sf package version create --package "Expense Manager" --installation-key test1234 --wait 10
    ```

8.  Install and test the package version in a scratch org. Use a different scratch org from the one you used in step three.

    ```nolang
    sf package install --package "Expense Manager@0.1.0-1" --target-org MyTestOrg1 --installation-key test1234 --wait 10 --publish-wait 10
    ```

9.  After the package is installed, open the scratch org to view the package.

    ```nolang
    sf org open --target-org MyTestOrg1
    ```

Package versions are beta until you promote them to a managed-released state. See: [Release an Unlocked Package](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-ver-promote.md).
