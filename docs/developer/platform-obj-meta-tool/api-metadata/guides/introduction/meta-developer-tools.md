---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 798f8318b175f35dd5ba56314a1901fafe7f2d29b87fe28998d11871338e6b3a
title: Metadata API Developer Tools
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-developer-tools.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-developer-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba0237421e64732d438de70f7cd99ea63c80ffbfdc5bf368fd1050e60439fea4
products:
  - Salesforce Platform
---

# Metadata API Developer Tools

Use the Salesforce Extensions for Visual Studio Code on Salesforce CLI to access Metadata API commands. Salesforce CLI and the Salesforce Extensions for Visual Studio Code streamline the process of using Metadata API.

The easiest way to access the functionality in Metadata API is to use the Salesforce Extensions for Visual Studio Code or Salesforce CLI. Both tools are built on top of Metadata API and use the standard tools to simplify working with Metadata API.

- The Salesforce Extensions for Visual Studio Code includes tools for developing on the Salesforce platform in the lightweight, extensible VS Code editor. These tools provide features for working with development orgs (scratch orgs, sandboxes, and DE orgs), Apex, Aura components, and Visualforce.
- Salesforce CLI is ideal if you use scripting or the command line for moving metadata between a local directory and a Salesforce org.

For more information about the Salesforce Extensions for Visual Studio Code or Salesforce CLI, see [Salesforce Tools and Toolkits](https://developer.salesforce.com/tools).

If you prefer to build your own client applications, the underlying calls of Metadata API have been exposed for you to use directly. This guide gives you more information about working directly with Metadata API.

You can use the Metadata API to manage setup and customization information (metadata) in Salesforce. For example:

- Export customizations as XML metadata files. See [Working with the Zip File](https://developer.salesforce.com/docs/platform/api-metadata/using/file-based-zip-file.md) and [`retrieve()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html).
- Migrate configuration changes between orgs. See [`deploy()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [`retrieve()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html).
- Modify existing customizations using XML metadata files. See [`deploy()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [`retrieve()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html).
- Manage customizations programmatically. See [CRUD-Based Metadata Development](https://developer.salesforce.com/docs/platform/api-metadata/using/meta-calls-intro.md).

You can modify metadata in test orgs in Developer Edition or sandboxes, and then deploy tested changes to production orgs in Enterprise, Unlimited, or Performance Editions. You can also create scripts to populate a new org with your custom objects, custom fields, and other components.

**See Also**

- [Declarative (File-Based) Metadata API Calls](https://developer.salesforce.com/docs/platform/api-metadata/using/file-based.md)
