---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8ddd07e8956c7f0c47f2ef1d56f6b03bdc2283f37098167ecda22f386dd67d
title: Changed Connect in Apex Output Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_connect_in_apex_output_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_output_classes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c710ea5409bf02211e322354c3155cd3df743ff0fb844c1a724ba76af62dfe6
description: These output classes have changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect in Apex Output Classes

These output classes have changes.

## Salesforce CMS

`ConnectApi.ManagedContentDocument`

This output class has these new and changed properties.

- `contentVersion`—Content version of the managed content.
- `variantVersion`—Variant version of the managed content.
- `version`—This property is no longer returned. For version information, use `contentVersion` and `variantVersion`.

`ConnectApi.ManagedContentProviderCollection`

This output class has this new property.

- `contentSpaceId`—ID of the managed content space, if provided.

`ConnectApi.ManagedContentProviderInstance`

This output class has this new property.

- `isEnabledForSpace`—Specifies whether the provider instance is enabled for the managed content space.

## Service Email

`ConnectApi.EmailMessageCapability`

This output class has this new property.

- `emailSize`—Size of a case’s email message HTML body.