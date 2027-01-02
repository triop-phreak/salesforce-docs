---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12de17610b24a2dcf272cfee1afd66d6ae507700e1f92b8c34331b68af965d7f
title: HL7Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-hl7-setting.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-hl7-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2ca0fbaf1906d544530a91d0cf93b0d4389c3ff7436e7def0c3943c5a991b29
products:
  - Health
---

# HL7Setting

Specifies parser support for electronic health record transmissions using the HL7 standard.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active.

### Value\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Limit 255 characters.
