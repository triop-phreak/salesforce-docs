---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 395f70a60968dd78771c18de1f7820af28a33eb51aac0d5bd0bcbb7d76dec37d
title: CalculationProcedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calculationprocedure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e54e213764798851a9e5a7ff6a9fa8ab3c0da353d93a925c1feffbd954147eb9
products:
  - Salesforce Platform
---
# CalculationProcedure

Performs a series of calculations using matrix lookups and user-defined variables and constants. The label for this object is Expression Set.

Expression Sets accept input variables and return output variables, both in JSON format. Expression Sets are especially useful for determining prices, rates, and quotes.

**note:** This object has been deprecated as of API version 55.0. In API version 55.0 and later, use the new Expression Set objects in Business Rules Engine instead.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

## Usage

OmniScripts and Integration Procedures can call Expression Sets. Expression Sets can call Decision Matrices.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CalculationProcedureHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CalculationProcedureFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CalculationProcedureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

