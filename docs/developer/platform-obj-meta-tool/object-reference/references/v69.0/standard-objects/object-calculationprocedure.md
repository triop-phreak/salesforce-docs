---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20cdf058b53475417f1d0bcf068e7cea97b0146877c8d5fbb94477b39c3b4247
title: CalculationProcedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calculationprocedure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ba3afa6e04b99214d2b6980509ce35fb5ed234221aa320f7d29d1a7e605afe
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

