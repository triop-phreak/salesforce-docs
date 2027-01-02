---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4418a347e190c7f0b18321bca48a242134e005d573e784556d88f7a34c2f0a8d
title: Referral Assignment Rule Assignee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-assignee-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-assignee-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4809983485b2b2e3efa10000f415f8bfe688b6c7bd42e8286e7be4db6a1bbe30
products:
  - Financial Services
---

# Referral Assignment Rule Assignee

The assignee returned as part of a referral assignment rule.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`type`|String|Assignment target type. Valid values are `USER` and `QUEUE`.|Big, 67.0|67.0|
|`id`|String|ID of the user or queue. User IDs start with `005`; queue IDs start with `00G`.|Big, 67.0|67.0|

