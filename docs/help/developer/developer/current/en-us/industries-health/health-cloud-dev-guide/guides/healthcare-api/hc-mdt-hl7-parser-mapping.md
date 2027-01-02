---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c7a67194e61a3301e486bcd14c346086b62c34977613d97420cec4e6ca8ee90
title: HL7ParserMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-hl7-parser-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-hl7-parser-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb65761c6780a250c63aebadc9b43f36a44f32e9e8cb88cc0baa2e719abddc6
products:
  - Health
---

# HL7ParserMapping

Determines which Apex class is used to parse HL7 segments.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active.

### EntityName\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Name of the configuration setting or value that is mapped. (Limit 255 characters.)

### ParserName\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Name of the selected HL7 parser. (Limit 255 characters.)

### ReceivingApplication\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Application receiving the HL7 data transmission. (Limit 255 characters.)

### ReceivingFacility\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Organization receiving the HL7 data transmission. (Limit 100 characters.)

### SendingApplication\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Application sending the HL7 data transmission. (Limit 255 characters.)

### SendingFacility\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Organization sending the HL7 data transmission. (Limit 255 characters.)

### Version\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: HL7 version in use. (Limit 255 characters.)
