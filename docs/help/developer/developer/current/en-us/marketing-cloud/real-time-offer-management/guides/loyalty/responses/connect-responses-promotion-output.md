---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7ccd2e95379e34fad9fe641bd32fe1a2162ab27e06b6866d308ca2bd50413fb
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a9c7736fe9b94ef2feecb9a998cc534ec74c366823cc4f00a0141c8505c108c
products:
  - Marketing
---

# Promotion

Output representation of the promotion with rule configuration.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`promotion​Configuration​Warnings`|String[]|List of warnings due to which the promotion wasn't created.|Small, 65.0|65.0|
|`promotion​Details`|[Unified Promotions Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-unified-promotions-output.md)[]|Details of promotion that's created or updated.|Small, 64.0|64.0|
|`rules`|[Template Configuration](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-template-configuration.md)[]|List of template configuration.|Small, 64.0|64.0|

