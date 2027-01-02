---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8918ac24f51891c6c5da3491be390e8fca3637369ee6561ef68679c51f40c8
title: Move Metadata from Production to Your Local File System
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-prod-to-local.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-prod-to-local.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc01a7d659e38038a78349999443c305bca7dee461de13a17bd8c79a03a77e4d
products:
  - Salesforce Platform
---

# Move Metadata from Production to Your Local File System

To make development changes without affecting your existing configurations, use Metadata API to move metadata to your local file system. Next, push metadata from your local file system to a shareable repository for development.

When you build customizations on Salesforce, you must preserve the functionality of your existing org during the development cycle. To build customizations without affecting your production org, save your production metadata in a version control system. Git integrates best with SFDX tools.

First, move the required metadata from the production org to your local file system. To move metadata to your local machine, use a retrieve call instead of a source pull. Next, push your files to a repository that is accessible to your team members with Git commands. The repository is now the original source of production metadata for your team’s development cycle.

Now that your production metadata is stored in a repository, move the necessary metadata back to your local file system to begin development work.

**See Also**

- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html)
- [source Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_source.htm#cli_reference_force_source)
