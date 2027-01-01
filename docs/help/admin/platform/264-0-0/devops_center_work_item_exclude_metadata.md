---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc404cf0cf13d833c9e893b35f2dd4d7af69abf064b0acb79ff87165f6ccb33b
title: Exclude Metadata from the Changes List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_exclude_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_exclude_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c112b4dbae93e85969d44d9f83cbf2d7147445916eac0a5f489a5a93922a5b
description: When retrieving changes from your development environment, you likely have files or metadata types that you want to exclude from committing to the source control repository. You can exclude individual files or all files in a specific directory with a .forceignore file. DevOps Center provides you the ability to view information about these ignored files but they don’t show up in the changes list.
products:
  - Salesforce Platform
release: "264"
---
# Exclude Metadata from the Changes List

When retrieving changes from your development environment, you likely have files or metadata types that you want to exclude from committing to the source control repository. You can exclude individual files or all files in a specific directory with a .forceignore file. DevOps Center provides you the ability to view information about these ignored files but they don’t show up in the changes list.

If the project repository was created using the provided repository template, your project already includes a .forceignore file. This file was likely modified to ensure it contains all the files and metadata types your team wants to exclude when pulling changes from its development environments. If the project was created using Salesforce CLI or some other method, we recommend that you check this file into the source control system.

If you’re familiar with using Salesforce CLI outside of DevOps Center, we honor excluding metadata when running any of the commands to deploy or retrieve metadata, such as `sf project deploy start` or `sf project retrieve start`.

Some common files and metadata that are often excluded:

- package.xml
- Profiles
- App menu and app switcher
- Settings
- Object translations
- LWC configuration files
- Tests

See [Salesforce Help: Determine What Metadata Types to Ignore During Development](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_forceignore.htm&type=5&language=en_US) for sample syntax and considerations when updating the .forceignore file.

#### See Also

- [_Salesforce DX Developer Guide_: How to Exclude Source When Syncing or Converting](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_exclude_source.htm)