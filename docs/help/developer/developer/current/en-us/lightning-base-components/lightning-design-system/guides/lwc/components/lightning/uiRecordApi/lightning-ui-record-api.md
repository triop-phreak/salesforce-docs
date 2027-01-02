---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c1c0e70b734d4cfd447325a39c947b3f5dd620d0caa3f8a5b5b50aae40ca2f3
title: UI Record API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/uiRecordApi/lightning-ui-record-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-ui-record-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 388c1f517cead0ce3184414cd66cecab34029ab9b208f85d99fb904d6112ae4d
products:
  - Salesforce Platform
---
# UI Record API

**`lightning/uiRecordApi`**

Get record data. Also create, delete, update record data.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**

The `lightning/uiRecordApi` module includes wire adapters to record data and get default values to create records. It also includes JavaScript APIs to create, delete, update, and refresh records.

The wire adapters are:

- getRecord
- getRecordCreateDefaults
- getRecordUi (Deprecated)

The JavaScript methods are:

- createRecord(recordInput)
- createRecordInputFilteredByEditedFields(recordInput, originalRecord)
- deleteRecord(recordId)
- generateRecordInputForCreate(record, objectInfo)
- generateRecordInputForUpdate(record, objectInfo)
- getFieldValue(record, field)
- getFieldDisplayValue(record, field)

For this module's specification and examples, see the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-record).

## LWC Recipes

The [LWC Recipes GitHub repository](https://github.com/trailheadapps/lwc-recipes) contains code examples for Lightning Web Components that you can test in an org.

For a recipe that uses `lightning/uiRecordApi`, see the following components in the LWC Recipes repo.

- `c-wire-get-record-dynamic-contact`
- `c-wire-get-record-static-contact`
- `c-wire-get-record-user`


**Specifications**



