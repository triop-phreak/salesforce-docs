---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c52a384c3d02cedd9df34302ccda6dde5609a74876a6ab7830a23c0e5a587ac9
title: Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/source-tracking/sfdx-dev-source-tracking-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-tracking-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20a6e65bf430d0282ae763f3d9bcbf00124ad5c2c3111eca50f81f6aa81beadd
products:
  - Salesforce Platform
---

# Best Practices

Get the most out of source tracking by following these best practices.

## Retrieve changes and resolve conflicts before deploying your changes to a sandbox

This practice helps other developers incorporate your changes and facilitates collaboration.

## Review metadata change history with a version control system like Git

With a version control system, you can version your changes, track change history, and review metadata changes before promoting to other environments, such as a sandbox.

## Get source tracking files back into sync

If source tracking gets confused and starts reporting inaccuracies, you can use the `project deploy|retrieve start` commands to get back into sync. Which command you use depends on which source you most trust: use `project deploy start` if you trust your local source files and `project retrieve start` if you trust what’s in your org. For either command, specify the `--ignore-conflicts` flag. See [Resolve Conflicts Between Your Local Project and Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-tracking-resolve-conflicts.md) for details and examples.
