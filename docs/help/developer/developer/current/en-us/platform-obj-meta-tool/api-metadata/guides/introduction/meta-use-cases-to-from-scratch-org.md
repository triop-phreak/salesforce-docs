---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 491e1f9023f3d9566ed035d84179720125b8c56c3bd917e8648e1d9b6f83f9be
title: Move Metadata Changes to and from a Scratch Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-to-from-scratch-org.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-to-from-scratch-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d53fdd481ead267de04d264574f24e994c84b49b7d7b9f6a27fdb440419b77c
products:
  - Salesforce Platform
---

# Move Metadata Changes to and from a Scratch Org

Use a scratch org to develop and test changes to metadata. You can perform your development within or outside the scratch org using Salesforce CLI or Salesforce Extensions for VS Code, which leverage the power of Metadata API.

Scratch orgs are created empty so that developers can specify the exact metadata and data to include from the source control system. The lifespan of a scratch org is indicated during creation, 1–30 days. They’re ephemeral to ensure the source of truth is always the source control system, and not the org itself.

You can move metadata from the source control system or to the scratch org using Salesforce CLI. Because scratch orgs use source tracking to identify changes, the CLI is the most efficient way to move metadata between your local repository and the scratch org. Continue to iterate through this process of moving metadata between your local file system and your scratch org until development is complete.

**See Also**

- [Push Source to the Scratch Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_push_md_to_scratch_org.htm)
- [Pull Source from the Scratch Org to Your Project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_pull_md_from_scratch_org.htm)
