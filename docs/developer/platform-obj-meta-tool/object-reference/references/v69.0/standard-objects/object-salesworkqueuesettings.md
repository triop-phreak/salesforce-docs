---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58b0bd5a0044e713a803ce41d9633221f2f7b08674df041978b9d80b3be03c32
title: SalesWorkQueueSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesworkqueuesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesworkqueuesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac5f9606957060f5ef9213beff5ea02094d64bd064168b1bd2b0be8d64a3116e
products:
  - Salesforce Platform
---
# SalesWorkQueueSettings

Represents settings used to customize work queue options for third-party scoring. Third-party scoring enables custom number fields on person accounts, contacts, and leads. You must be a Sales Engagement customer to update this object. Previously, you could only use the Einstein Intelligence Score for third-party scoring.

**note:** This object can’t be packaged.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### FeatureName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A value that represents the name of the work queue settings.

To use custom number fields in the work queue, the value must be entered as `ThirdPartyScore`.

### TargetEntity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The related record object of the custom number field. Acceptable SObjects include PersonAccount, Contact, and Lead.

### TargetField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the DeveloperName of the custom number field related to the TargetEntity. Custom fields must have a custom number data type.

- To use Einstein Intelligence Score for lead scoring, enter `ScoreIntelligence.Score` for the DeveloperName.
- To remove custom number fields from the work queue, enter `None`.

