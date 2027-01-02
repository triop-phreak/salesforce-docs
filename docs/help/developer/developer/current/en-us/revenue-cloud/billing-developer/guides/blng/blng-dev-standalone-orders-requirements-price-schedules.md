---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4b589b317952c7439b88b8b535f2b08cfedae61a6a740976498bb2e61c28706
title: Requirements for Standalone Order Products with Price Schedules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-standalone-orders-requirements-price-schedules.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-standalone-orders-requirements-price-schedules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74767281c153fd9586d75815926d576b1e47015cc42faa11466d5d6f806d0920
products:
  - Salesforce Billing
---

# Requirements for Standalone Order Products with Price Schedules

Create a standalone order product with price schedules through API in Salesforce Lightning or Salesforce Classic.

|Required Editions|
|-----------------|
|Available in: Salesforce Billing Winter ’21 and later|

**important:** Salesforce CPQ doesn’t automatically create price schedules for standalone order products. You must create the price schedule and its price tiers on your own. Each price schedule requires at least one price tier.

## Required Fields

|Field|Value|
|-----|-----|
|Billing Frequency|Invoice Plan|
|Billing Rule|[Required]|
|Charge Type|Recurring|
|Revenue Recognition Rule|[Required]|
|Tax Rule|[Required]|

|Field|Value|
|-----|-----|
|Account|[Required]|
|Effective Date|[Required]|
|Price Book|[Required]|
|Status|Draft|

|Field|Value|
|-----|-----|
|Billing Frequency|[Required]|
|Charge Type|Usage|
|End Date|[Required]|
|Price Book Entry|[Required]|
|Price Schedule|[Required]|
|Quantity|[Required]|
|Service Date|[Required]|
|Unit Price|[Required]|

|Field|Value|
|-----|-----|
|Discount Unit|[Required]|
|Price Type|[Required]|

|Field|Value|
|-----|-----|
|Lower Bound|[Required]|
|Optional|[Optional]|
|Price Model|[Required]|
|Price Schedule|[Required]|

