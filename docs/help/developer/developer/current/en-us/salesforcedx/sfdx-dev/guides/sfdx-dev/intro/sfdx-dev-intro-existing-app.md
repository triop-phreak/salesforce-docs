---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fe8d4fdf4b554061b06a7aeb4cefae866d2c9707d551c9a5d530d7ef6f59d3f
title: Migrate or Import Existing Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/intro/sfdx-dev-intro-existing-app.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-intro-existing-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6e4c5c44ca9d0b0293ec670a8bba4525b0d1ff26c160976713a07334f5c9c82
products:
  - Salesforce Platform
---

# Migrate or Import Existing Source

Use the Metadata API to retrieve the code, and then convert your source for use in a Salesforce DX project.

**tip:** If your current repo follows the directory structure that is created from a Metadata API retrieve, you can skip the retrieve step and go directly to converting the source.

1.  [Set up your project.](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-workspace-setup.md)

2.  [Retrieve your metadata.](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-create-from-existing.md)

3.  [Convert the metadata formatted source you just retrieved to source format.](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-convert-mdapi.md)

4.  [Authorize the Developer Hub org for the project.](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth.md)

5.  [Configure your local project.](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-config.md)

6.  [Create a scratch org.](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-create.md)

7.  [Push the source from your project to the scratch org.](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-push-md-to-scratch-org.md)

8.  [Develop the app.](https://developer.salesforce.com/docs/platform/sfdx-dev/develop/sfdx-dev-develop.md)

9.  [Pull the source to sync your project and scratch org.](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-pull-md-from-scratch-org.md)

10. [Run tests.](https://developer.salesforce.com/docs/platform/sfdx-dev/develop/sfdx-dev-testing.md)

11. Add, commit, and push changes. Create a pull request.

Deploy your app using one of the following methods:

- Build and release your app with managed packages
- Build and release your app using the Metadata API
