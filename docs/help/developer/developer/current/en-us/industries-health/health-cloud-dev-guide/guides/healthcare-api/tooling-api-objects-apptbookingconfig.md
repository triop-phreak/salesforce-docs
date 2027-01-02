---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d23223e678c093c08599825ea59f63c1aec8cda6fe6a0cba6739071d036d9bc5
title: ApptBookingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-apptbookingconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/tooling-api-objects-apptbookingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86b026e3b27545cf087dd9552c653d793f53f1c8c453ab793182fe04e0ab5128
products:
  - Health
---

# ApptBookingConfig

Represents a collection of fields to set up appointment scheduling. This object is available in API version 52.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ApexClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Apex class that's used when scheduling an appointment using an external scheduling system. If not specified, the default Health Cloud-supplied Apex class is used.
- **Relationship Name**: ApexClass
- **Relationship Type**: Lookup
- **Refers To**: ApexClass

### AssignedProviderRole

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Role used in an Account Contact Relation record to associate a patient (Person Account) with their assigned provider (Contact).

### AttendanceThresholdPct

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Percentage of attended appointments above which a time slot is highlighted in the scheduling console.

### BestTimeSlotsDefinition

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the attendance prediction taken from Einstein Discovery.

### CanCreateDuplicateRecord

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: If true, Health Cloud creates a new record when two or more existing records contain duplicate data. If false, Health Cloud stops processing and creates a case you can review to reconcile the duplicates.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

{% include "../../../shared/partials/resource-set-unique-developername.md" %}

### GetSlotStatusTimeout

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of milliseconds before a request to retrieve time slot statuses from a scheduling system times out. Valid values are from 0 through 60000.

  This field is available in API version 62.0 and later.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a configuration is active.
- **Default value**: `false`

### IsSingleSourceSystem

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the configuration is associated with a single source system.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the appointment booking configuration.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The UI label of Appointment Booking Configuration

### NamedCredentialId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The fully-qualified named credential used by the Apex class to connect to an external scheduling system.

  This field is a relationship field.

- **Relationship Name**: NamedCredential
- **Relationship Type**: Lookup
- **Refers To**: NamedCredential

### ServiceApptRecordTypeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record type of the service appointment used for appointment scheduling.
