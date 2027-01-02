---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2607f2851ff1ccbb01250a3c636d9b1013eca9f908b8430753c8b4c8588b8c7
title: Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8d3a0a65d608d32b97118b7a29f496e1662c162756f7529e0efbe53acdcbde9
products:
  - Salesforce Platform
---

# Quick Start

Salesforce CLI is a command-line interface that simplifies development and build automation when working with your Salesforce org. Use it to create and manage orgs, synchronize source to and from orgs, create and install packages, and more.

Salesforce CLI is based on oclif, an open-source framework for building command-line interfaces in Node.js. You run it on your local machine or continuous integration (CI) system. It supports the installation of custom plugins.

**important:** Are you still using `sfdx` (v7)? See [Move from sfdx (v7) to sf (v2)](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-move-to-sf-v2.md) if so.

Run through these steps to install Salesforce CLI on your computer and optionally configure it for your specific environment.

1.  [Read the system requirements to ensure Salesforce CLI works correctly on your computer.](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-sys-req.md)

2.  [Install Salesforce CLI on your computer.](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-cli.md)

    Follow the documentation for your computer's operating system, such as Windows or macOS. You can also install using `npm` or from a TAR file.

3.  Verify that you've installed Salesforce CLI correctly by opening a terminal (macOS, Linux) or command prompt (Windows) and running this command to see the list of all available CLI commands.

    ```nolang
    sf commands
    ```

    Run this command to see the version of Salesforce CLI you just installed.

    ```nolang
    sf --version
    ```

4.  [Optionally configure Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli.htm) so it works exactly how you want.

    Here are a few examples of what you can do:

    - Enable autocomplete.
    - Set CLI configuration and environment variables.
    - Customize the colors in the `--help` output.
    - Use Salesforce CLI from behind a company firewall.

5.  Read the [weekly release notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md) to learn about new features, changes, and bug fixes.

Congratulations! You can now start using Salesforce CLI for all kinds of fun tasks. For example, read [this documentation](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro_sample_repo.htm) to learn how to use a sample GitHub repo to get started with Salesforce DX.

**See Also**

- [_Salesforce DX Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev)
- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html)
- [oclif: The Open CLI Framework](https://oclif.io/)
