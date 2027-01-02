---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a146d27b225d36ac52f3105eb9bfff1b25ad2b47aa8c4ed4c738b9b531c0f63f
title: How Salesforce Developer Experience (DX) Tooling Changes the Way You Work
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/intro/sfdx-dev-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94cecc767d2ec3d069642750564e00decc9c74aaef71d489d2fcd1905cffb957
products:
  - Salesforce Platform
---

# How Salesforce Developer Experience (DX) Tooling Changes the Way You Work

Salesforce DX tooling provides modern experience to manage and develop apps on the platform across their entire lifecycle. It brings together source-driven development, team collaboration with governance, and new levels of agility for custom app development on Salesforce based on modern best practices.

Highlights include:

- Your tools, your way. You use the developer tools you already know.
- The ability to apply best practices to software development. Source code and metadata exist outside of the org and provide more agility to develop Salesforce apps in a team environment. Instead of the org, your version control system is the source of truth.
- A powerful command-line interface (CLI) removes the complexity of working with your Salesforce org for development, continuous integration, and delivery.
- Flexible and configurable scratch orgs that you build for development and automated environments. This new type of org makes it easier to build your apps and packages.
- You can use any IDE or text editor you want with the CLI and externalized source.

**note:** Salesforce DX tooling requires the API Enabled system permission, which provides programmatic access to your org's information.

Audience: ISV Partners, Consulting Partners, Developers, Admins

## Are You Ready to Begin?

Here’s the basic order for doing your work using Salesforce DX. These workflows include the most common CLI commands. For all commands, see the _Salesforce CLI Command Reference_.

- [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Enable Dev Hub](https://developer.salesforce.com/docs/platform/sfdx-setup/sfdx-setup-enable-devhub.md)
- [Use a Sample Repo to Get Started](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-sample-repo.md)
- [Create an Application](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-create-new-app.md)
- [Migrate or Import Existing Source](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-existing-app.md)

Optionally, install:

- [Salesforce Extensions for VS Code](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/vscode-overview.html)
- [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html)
- [DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5)

- **[Get Started by Using a Sample Repo](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-sample-repo.md)**


    The quickest way to get going with Salesforce DX tooling is to clone the `dreamhouse-lwc` GitHub repo. Use its configuration files and Salesforce application to try some commonly used Salesforce CLI commands. In addition to source code for the application, the repo includes sample data and Apex tests.

- **[Get Started by Creating a New DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-get-started-dx.md)**


    Let's say you're a Salesforce developer who creates awesome org customizations using declarative tools and builders, such as Flow and Lightning App Builder. You've heard about source-driven development, and want to move in that direction. You therefore need to extract your customizations from your org and store them in a source control system, such as GitHub, which then becomes your new source of truth. But you're not quite sure how it all works and would like to get some hands on practice using simple use cases. Keep reading!

- **[Create an Application](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-create-new-app.md)**


    Follow the basic workflow when you are starting from scratch to create and develop an app that runs on the Lightning Platform.

- **[Migrate or Import Existing Source](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-existing-app.md)**


    Use the Metadata API to retrieve the code, and then convert your source for use in a Salesforce DX project.

- **[Salesforce DX Release Notes](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-releasenotes.md)**


    Use the Salesforce Release Notes to learn about the most recent updates and changes to development environments, packaging, platform development tools, and Salesforce APIs.

**See Also**

- [Developer Experience (DX) Developer Center](https://developer.salesforce.com/developer-centers/developer-experience)
- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html)
