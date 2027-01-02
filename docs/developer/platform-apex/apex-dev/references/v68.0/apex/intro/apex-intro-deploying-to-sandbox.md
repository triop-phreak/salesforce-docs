---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54b2135465480a1d815397bbdb39c311b1b4d7a2857af783eea0592538ac66e8
title: Deploying Apex to a Sandbox Organization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/intro/apex-intro-deploying-to-sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-deploying-to-sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96d12d733200fdf7b21181cb303018dcb4224af1f420017a798c29a48c9f6bc8
products:
  - Salesforce Platform
---

# Deploying Apex to a Sandbox Organization

Sandboxes create copies of your Salesforce org in separate environments. Use them for development, testing, and training without compromising the data and applications in your production org. Sandboxes are isolated from your production org, so operations that you perform in your sandboxes don’t affect your production org.

To deploy Apex from a local project in the Salesforce extension for Visual Studio Code to a Salesforce organization, see [Salesforce Extensions for Visual Studio Code](https://developer.salesforce.com/tools/vscode/).

You can also use the `deploy()` Metadata API call to deploy your Apex from a developer organization to a sandbox organization.

A useful API call is `runTests()`. In a development or sandbox organization, you can run the unit tests for a specific class, a list of classes, or a namespace.

You can also use Salesforce CLI. See [Develop Against Any Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_develop_any_org.htm) for details.

For more information, see [Deploying Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/deploying/apex-deploying.md).
