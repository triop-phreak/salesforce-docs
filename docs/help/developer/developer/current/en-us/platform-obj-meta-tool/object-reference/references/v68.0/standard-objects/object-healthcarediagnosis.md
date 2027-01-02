---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 372bc1ad8981505689c13290876d06aade2da86e673e38ca6c00e959cd6f3b60
title: HealthCareDiagnosis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-healthcarediagnosis.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcarediagnosis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aefb51510e8720913927e80c95045b4095ea4f01d047920b645521516a70b38c
products:
  - Salesforce Platform
---
# HealthCareDiagnosis

Represents information related to industry-standard healthcare diagnosis codes. Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

The Code Set and Code Set Bundle objects improve on the old objects by adding support for terminology system information. This added support comes in the form of the Source System and Version fields.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [HealthCareDiagnosisChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 60.0.

- [HealthCareDiagnosisHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [HealthCareDiagnosisOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [HealthCareDiagnosisShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

