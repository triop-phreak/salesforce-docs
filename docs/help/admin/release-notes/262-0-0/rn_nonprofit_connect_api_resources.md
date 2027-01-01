---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc9939c4944e69048c90d79ce49abfeb78b658d0aa8cb10fb5eb469a54357626
title: Changed Connect REST API for Nonproft
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_nonprofit_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_nonprofit_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dce859b31535da89d798ad783dec4b27cfc9a2aab35862cac23994f7c0d7d94
description: Learn more about the changed connect API available in Nonprofit.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST API for Nonproft

Learn more about the changed connect API available in Nonprofit.

## Fundraising

Processing Options Details Input

This request body has these new properties.

- `disableGiftCommitmentScheduleValidations`—Indicates whether a subset of Gift Commitment Schedule validation rules is disabled for the request. The default is `false`
- `disableGiftCommitmentValidations`—Indicates whether a subset of Gift Commitment validation rules is disabled for the request. The default is `false`.
- `disableGiftTransactionValidations`—Indicates whether a subset of Gift Transaction validation rules is disabled for the request. The default is `false`.

#### See Also

- [_Nonprofit Cloud Developer Guide_: Fundraising Business APIs](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_business_api_rest_reference.htm)