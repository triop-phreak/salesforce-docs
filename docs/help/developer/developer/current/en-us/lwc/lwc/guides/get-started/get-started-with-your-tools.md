---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbd33845f22e91fa7e26e3779811a10d07ca28ba0ee0278a64fdf48f5afb4a77
title: Deploy Using Your Own Tools
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-with-your-tools.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-with-your-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e541d9dbefb07775c78fa3f50537b78be49e943aef01dc760454dadcb2024b8
products:
  - Salesforce Platform
---
# Deploy Using Your Own Tools

Not using Salesforce DX tools? That’s OK! Use your own tools and the Metadata API to deploy Lightning web components.

Sometimes, developers and release management teams use deployment environments that don’t use Salesforce DX tools. For example, a deployment environment might use Eclipse, multiple repositories, and tools like ANT or GNU Make. Or, your team may have an established in-house release process. While we recommend using our tools, you can use metadata to deploy components in your own way.

To develop and deploy Lightning web components using packages and Metadata API, follow these steps.

1.  [Create a zip archive](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm) that includes your component files and a package.xml manifest file. The Metadata API type for Lightning web components is [LightningComponentBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_lightningcomponentbundle.htm).
2.  Use a tool like the [ANT Migration Tool](https://developer.salesforce.com/docs/atlas.en-us.daas.meta/daas/meta_development.htm) or your own tool to deploy the component to a sandbox or scratch org.

**important:** When you use the Salesforce CLI, you get change tracking between your project and your target scratch org. Without these tools, you must come up with your own solution. A repository like Github monitors code changes. Sandboxes support Auditing for changes to data or fields.

If you’re using Prettier, consider adding a [pre-commit hook](https://lwc.dev/guide/install#tools) to ensure that your code is properly formatted.
