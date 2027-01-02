---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46b967115d2f837fbadcadec32045e71a1c0a4c088fb2cb6b87fd0d530d68654
title: Claims (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-claims.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-claims.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0378f314ddf7c576be1739b342fa45584de28e076394ab56a92c1dd4ee6869db
products:
  - Public Sector
---

# Claims (POST)

Create multiple claims, each with claim items and supporting documents, in a single request.

## Resource


```nolang
/connect/outbound-payments/claims
```

## Available Version

68.0

## HTTP Methods

POST

## Usage

Use this resource to create claims in bulk on behalf of a constituent. In one request, create multiple claims and include claim items and supporting documents for each claim.

If any claim in the request can't be created, the entire request is rolled back and records aren't saved. The response returns one result entry for each submitted claim, in request order.

For each claim in the request, this resource creates a Claim record and, under it, one ClaimItem record for each claim item and a ContentDocumentLink and DocumentChecklistItem record for each document. When a claim item includes an authorized product delivery ID, the resource also updates the AuthorizedProductDelivery record to reference the new claim item.

## Request Body for POST

### Root XML Tag

`<ClaimCollectionInput>`

[Claim Collection Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-claim-collection-input.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`bulkClaimRecord`|Object|The collection of claims to create, each with its claim items and documents. The request body maps to `ClaimCollectionInputRepresentation`.|Required|68.0|

## Response Body for POST

[Claim Collection Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-claim-collection.md)

### Properties

|Status Code|Description|
|-----------|-----------|
|200|The claims, claim items, and documents were created successfully.|
|400|The request failed validation, or a claim couldn't be created. Because this request runs in all-or-nothing mode, records aren't saved.|
|403|The user doesn't have access to this resource.|

