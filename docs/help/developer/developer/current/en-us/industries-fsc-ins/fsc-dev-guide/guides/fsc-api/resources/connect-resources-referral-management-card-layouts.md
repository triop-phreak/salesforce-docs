---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 262ec1d9f7380c1ef6f8702bea7246461c274ad11b3c2189c4ad08e4a9b45613
title: Referral Management Card Layouts (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-management-card-layouts.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-management-card-layouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc308e9e58429e1011f5a1a9069823c47da1276a51f37cde7f62dc644ada780a
products:
  - Financial Services
---

# Referral Management Card Layouts (GET, PUT)

Create or update a referral card layout along with its cards, sections, and fields. Get a paginated list of referral card layout records. The list includes card layouts only.

**Resource**


```nolang
/connect/referral-management/card-layouts
```

**Resource Example**

Replace {yourInstance} with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/card-layouts
```

**Available Version:** 68.0

**Requires Chatter:** No

**HTTP Methods:** GET, PUT

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`pageSize`|Integer|Number of records to return on a page. Must be between 1 and 500. The default value is 100.|Optional|68.0|
|`offset`|Integer|Number of records to skip before returning results. The value must be 0 or greater. The default value is 0.|Optional|68.0|
|`searchText`|String|Text to filter layouts whose name contains the specified text. Matching is case-insensitive.|Optional|68.0|
|`isActive`|Boolean|Indicates whether to return only active card layouts (`true`) or all card layouts (`false`). The default value is `false`.|Optional|68.0|

**Response Body for GET:** [Referral Detail Card Layout List](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-detail-card-layout-list.md)

**Request Body for PUT:** [Referral Detail Card Layout Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-detail-card-layout-input.md)

**Response Body for PUT:** [Referral Detail Card Layout](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-detail-card-layout.md)
