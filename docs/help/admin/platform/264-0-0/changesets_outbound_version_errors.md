---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765c8d3e87c4cdc35c99c6e2c570c2ff4c8aa8c54e001247f863de2e763fe178
title: Outbound Change Set Validation Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_outbound_version_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_version_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 578a40a0ffd80b9fda5e762d70434ca6ddc7c8289eb0eac8ad83803a18838271
description: If you receive an error about cross-version validation, the org used to create the outbound change set is running on a different version than the destination org.
products:
  - Salesforce Platform
release: "264"
---
# Outbound Change Set Validation Errors

If you receive an error about cross-version validation, the org used to create the outbound change set is running on a different version than the destination org.

This error typically occurs during upgrades, because orgs may be upgraded at different times due to Salesforce staggered releases. If you receive this error, you can only deploy those components that are compatible between versions.

#### See Also

- [Create an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_outbound.htm&release=264.0.0&type=5 "An outbound change set is a change you send from the Salesforce org you are logged into to another org.")
- [Upload an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_init_deploy.htm&release=264.0.0&type=5 "When you've assembled the components in a change set, you can upload it to another Salesforce org. After you upload a change set, you can't edit it or recall it.")