---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cdbbd450fb5a75385528b00d3a6ba1a53707bbed5326ffa9c2e601054d9769b
title: Troubleshoot Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a27b3457ad84aec313d805d46729afb257c9ea419c84d74ed10738a1bf8c7ea
products:
  - Salesforce Platform
---

# Troubleshoot Salesforce CLI

Here’s a list of Salesforce CLI errors and how to fix them.

- **[Check Our GitHub Repository for Issues and Discussions](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-gh-issues.md)**


    Don't see your problem in this section? Then check out the issues that our customers and open-source community enter in the top-level Salesforce CLI GitHub repository.

- **[Use the Doctor to Troubleshoot Problems](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-doctor.md#use-the-doctor-to-troubleshoot-problems)**


    Quickly gather Salesforce CLI configuration data and run diagnostic tests with the `doctor` command. The main use case of the command is to easily generate information files that you can attach to GitHub issues or provide to Salesforce Customer Support. You can also use the `doctor` command to troubleshoot Salesforce CLI problems by interpreting the output yourself.

- **[Debug a Command with the --dev-debug Flag](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-dev-debug.md)**


    When a Salesforce CLI command fails with an unhelpful error, run it again with the global `--dev-debug` flag to print detailed trace logs and full stack traces.

- **[Debug Errors When Deploying or Retrieving Source](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-temp-mdapi-dir.md)**


    When you run `project deploy start` or `project retrieve start`, Salesforce CLI creates a temporary directory with all the metadata files, and then deletes the directory upon successful completion of the command. If you run into errors when executing either command, retaining these files can be useful for debugging purposes.

- **[Error: Bad CPU Type](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-macos-cpu.md)**


    You get the error `Bad CPU type in executable` when you try to install Salesforce CLI on macOS.

- **[Where is Salesforce CLI Installed?](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-install-dirs.md)**


    When troubleshooting installation problems, it's often useful to know which directories Salesforce CLI is installed in.

- **[Error: Command Failed with ENOENT](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-node.md)**


    After recently installing Salesforce CLI, you get this error when you run a command such as `project generate`.

- **[Error After Installing Salesforce CLI on PowerShell Using npm](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-power-npm.md)**


    After installing Salesforce CLI on Windows PowerShell using npm, you get a security policy error whenever you try to execute any CLI command. Installing with the Windows-specific installer works correctly.

- **[Error Installing on Windows About the PATH Not Updated](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-windows-path-var.md)**


    While installing Salesforce CLI on Windows using the `*.exe` installer executable, you get the error `PATH not updated, original length XX > 1024`, where `XX` is a number greater than 1024.
