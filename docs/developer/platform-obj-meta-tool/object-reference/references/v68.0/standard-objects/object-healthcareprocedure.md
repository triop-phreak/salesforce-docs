---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12982d146e7a3b2c27adbee0797366f5750ddebcec80a0d5a45bcd5268998b29
title: HealthCareProcedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-healthcareprocedure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcareprocedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 748bd4f0940dd1dc1dec34209e596b7c79ebb2f1e92a03a1baa3f8dd654f16aa
products:
  - Salesforce Platform
---
# HealthCareProcedure

Represents information related to industry-standard healthcare procedure codes. Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

The Code Set and Code Set Bundle objects improve on the old objects by adding support for terminology system information. This added support comes in the form of the Source System and Version fields.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [HealthCareProcedureChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 60.0.

- [HealthCareProcedureHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [HealthCareProcedureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [HealthCareProcedureShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

