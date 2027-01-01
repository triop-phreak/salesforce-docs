---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c521a7bf3f28862a3bff1d588a35bb83bc1799d1dc93ada602345d128d85924c
title: Link Context Definitions to Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_extend_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_extend_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa1cdfc0c72b1b6d021df7cb841e3662347ae5d1f141a2f2cf828a616efd8a82
description: Link your pricing procedure to your extended context definition to enable efficient data access.
products:
  - Revenue Cloud
release: "264"
---
# Link Context Definitions to Pricing Procedures

Link your pricing procedure to your extended context definition to enable efficient data access.

1. From the App Launcher, find and select **Pricing Procedures**.
2. Select your pricing procedure and deactivate the current version.
3. Click **Edit** and select your extended context definition in the Context Definition field.
4. Save your changes.
5. Update the Pricing Procedure Properties start date to a time after you created the extended context definition.
6. Save and activate the pricing procedure.
7. In Revenue Settings within Setup, select this pricing procedure to apply it to all quotes and orders.

Context Definition Troubleshooting

If you encounter pricing errors after extending a context definition, check for these common issues:

Context definition has both ClonedFrom and InheritedFrom populated

If a context definition record has values in both the ClonedFrom and InheritedFrom fields, it can cause pricing errors. If you find affected records, delete them and recreate the context definition extension.

Something went wrong while hydrating additional context fields

This error can occur when the context definition is out of sync with the pricing procedure, when the context definition was cloned instead of extended, or when the context definition was created without the required permissions. Verify that you extended (not cloned) the context definition and that the pricing procedure references the correct extended context definition.