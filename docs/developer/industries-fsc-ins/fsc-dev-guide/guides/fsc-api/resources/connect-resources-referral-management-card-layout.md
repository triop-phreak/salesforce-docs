---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4e3c45d21f6c8864d5650c87cab5058ad09e76e01c10fd9d8303b3828eb446d
title: Referral Management Card Layout by ID (GET, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-management-card-layout.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-management-card-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c27425cd3bd7b6f0efac4a09adbc92626412692cb33b68772de01583a874ee4
products:
  - Financial Services
---

# Referral Management Card Layout by ID (GET, PATCH, DELETE)

Retrieve the details of a referral card layout record along with its sections and fields, activate or deactivate a layout, and delete a deactivated layout. You can't delete an active card layout. Deactivate the layout first, and then delete it. If `layoutId` belongs to a form configuration rather than a card layout, the API shows error.

**Resource**


```nolang
/connect/referral-management/card-layouts/{layoutId}
```

**Resource Example**

Replace {yourInstance} with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/card-layouts/a0X5g000000ABcD
```

**Available Version:** 68.0

**Requires Chatter:** No

**HTTP Methods:** GET, PATCH, DELETE

**Path Parameter for GET, PATCH, DELETE**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`layoutId`|String|ID of the referral card layout record to retrieve, delete, activate, or deactivate.|Required|68.0|

**Response Body for GET:** [Referral Detail Card Layout Detail](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-detail-card-layout-detail.md)

**Request Body for PATCH:** [Referral Detail Card Layout Status Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-detail-card-layout-status-update-input.md)

**Response Body for PATCH:** [Referral Detail Card Layout Status Update](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-detail-card-layout-status-update.md)

**Response Body for DELETE:** [Referral Detail Card Layout Delete](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-detail-card-layout-delete.md)
