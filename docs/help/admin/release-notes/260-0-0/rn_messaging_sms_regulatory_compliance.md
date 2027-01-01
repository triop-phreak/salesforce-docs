---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6362f9174f413febdc558789ac9be1bee0f246b05779259493f38da9e7135577
title: Manage Brands, Campaigns, and SMS Code Requests from Production Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_messaging_sms_regulatory_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_sms_regulatory_compliance.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e3347131f7b270757ab7b6965fe227322f08bd28f5e2c5225aa9557a5920643
description: Your changes to brands, campaigns, and SMS code requests are now restricted to production environments.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manage Brands, Campaigns, and SMS Code Requests from Production Only

Your changes to brands, campaigns, and SMS code requests are now restricted to production environments.

**Where:** This change applies to Enhanced SMS channels. [View supported editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**Why:** In sandbox orgs, the Regulatory Compliance node will be in read-only mode, preventing admin users from making changes except viewing submitted requests. This ensures all brands and campaigns are registered in production instances to meet regulatory requirements.

For SMS code requests, you will be able to request them only from your production org.

**How:** Continue to request brands, campaigns, and SMS codes from your production instances.