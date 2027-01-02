---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f535d07762039927ed8dc3331c17315d113adda85e31af8cc449caea145d0b32
title: "Quick Start: Metadata API"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2652c157b342fb54d42fb6b9e554eacc1639c37abe2157bc1eac4b3c23a539c
products:
  - Salesforce Platform
---

# Quick Start: Metadata API

Get started with Metadata API by retrieving a small set of metadata components from your org on the Salesforce CLI.

## Resources for Beginner Developers

If you’re a beginner developer and haven’t used Salesforce CLI before, learn how to set up your environment and practice with a sample application. These Trailheads guide you through setup with SFDX and introduce you to Metadata API.

[App Development with Salesforce DX](https://trailhead.salesforce.com/content/learn/modules/sfdx_app_dev)

Walk through setting up your environment and developing with Salesforce CLI using the Dreamhouse sample app. After you add a feature to your Dreamhouse app, you deploy metadata to your Dev Hub org with Salesforce CLI.

[Package.xml Metadata Management](https://trailhead.salesforce.com/content/learn/modules/package-xml)

Learn more about metadata and package.xml files. Build a package.xml file to deploy changes from a scratch org to your Trailhead Playground.

## Quick Start for Developing with Metadata API

If you have some experience in Salesforce development but want to get started with Metadata API, use this quick start. The quick start walks you through a retrieval of metadata components, which is the first step of the development process.

- [Metadata Development Prerequisites](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-prereqs.md)

  Complete these prerequisites before you start developing with Metadata API.

- [Step 1: (Optional) Add Metadata Components to an Org Using the UI](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-add-components.md)

  If you’re starting with a new practice org that doesn’t have customizations, you only have standard metadata that can’t be retrieved. To use the Metadata API retrieve call, add a component on the Salesforce UI to your practice org. If you’re working on an existing project, you already have components to retrieve and can skip this step.

- [Step 2: Build a Package.xml Manifest](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-build-manifest.md)

  The package.xml manifest file lists the components to retrieve from your org.

- [Step 3: Retrieve Components with Metadata API](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-use-retrieve.md)

  With Salesforce CLI, retrieve a file representation of the specified components in your package.xml manifest.

**See Also**

- [Move Metadata from Production to Your Local File System](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-prod-to-local.md)
