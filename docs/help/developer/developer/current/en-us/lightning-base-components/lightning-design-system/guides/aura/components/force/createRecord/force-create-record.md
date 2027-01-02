---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5384fb81f0d31a4cfb7bcf5e0e132ac6bac594576740524defac22cd24a8240
title: Create Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/createRecord/force-create-record.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-create-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4bb8814e362597e82156a44f689b5d8aa41bad9136f24b18776c2eb0b23f40c
products:
  - Salesforce Platform
---
# Create Record

`force:createRecord`

Displays the Full Record Create panel.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


This event opens a page to create a record for the specified `entityApiName`, for example, "Account", or "myNamespace**MyObject**c".

**note:** We recommend implementing `lightning:pageReferenceUtils` instead and creating the object using `lightning:navigation` with the `standard__object` page type. This launches a record create page with fields prepopulated with default values.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation.htm).

To display the record create page for an object, set the object name on the `entityApiName` attribute and fire the event. `recordTypeId` is optional and, if provided, specifies the record type for the created object. Provide `recordTypeId` as a separate field, not as part of `defaultFieldValues`. `defaultFieldValues` is optional and, if provided, specifies values to use to prepopulate the create record form.

This example displays the record create panel for contacts.

```javascript
createRecord : function (component, event, helper) {
    var createRecordEvent = $A.get("e.force:createRecord");
    createRecordEvent.setParams({
        "entityApiName": "Contact"
    });
    createRecordEvent.fire();
}
```

This event is handled by the one.app container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites. This event presents a standard page to create a record. That is, it doesn’t respect overrides on the object’s create action.

The following objects are not supported by `force:createRecord`:

- `ContractLineItem`
- `EventRelation`
- `OpportunityLineItem`
- `OrderItem`
- `QuoteLineItem`
- `TaskRelation`
- `WorkOrderLineItem`

## Prepopulating Field Values

The `defaultFieldValues` attribute lets you prepopulate the create record form with default or calculated field values. Prepopulated values can accelerate data entry, improve data consistency, and otherwise make the process of creating a record easier. Specify default field values as name-value pairs in a JavaScript object.

This example displays the record create panel for a contact with two fields prepopulated.

```
var createAcountContactEvent = $A.get("e.force:createRecord");
createAcountContactEvent.setParams({
    "entityApiName": "Contact",
    "defaultFieldValues": {
        'Phone' : '415-240-6590',
        'AccountId' : '001xxxxxxxxxxxxxxx'
    }
});
createAcountContactEvent.fire();
```

You can specify values for fields even if they’re not available in the create record form.

- If the field is hidden because it’s not on the page layout, the value specified in `defaultFieldValues` is saved with the new record.
- If the current user doesn’t have create access to the field, due to field-level security, attempts to save the new record result in an error.

Error messages can’t reference fields the current user doesn’t have access to. This constraint means the user won’t know why the error occurred or how to resolve the issue. Firing the `force:createRecord` event tells the app to use the standard create record page. You can’t catch errors that occur there, or alter the create page interface or behavior, for example, to show an improved error message. For this reason, it’s essential to perform access checks in your own code, before firing the event.

You can’t prepopulate system-maintained fields, such as Id or record modification time stamps. Default values for these fields are silently ignored.

Prepopulating rich text fields is unsupported. It might work for simple values, but the internal format of rich text fields is undocumented, so setting complex values that include formatting is problematic. Use at your own risk.

Default values on dependent picklists are available on accounts, opportunities, cases, contacts, leads, and custom objects.

Date and time field values must use the ISO 8601 format. For example:

- Date: 2017-07-18
- Datetime: 2017-07-18T03:00:00Z

While the create record panel presents datetime values in the user’s local time, you must convert datetime values to UTC to prepopulate the field.



**Specifications**

## Attributes

| Name                 | Description                                                                                                                                                                                                                                                                                            | Type   | Default | Required |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ------- | -------- |
| `defaultFieldValues` | Prepopulates fields on a record create panel, including fields not displayed on the panel. ID fields and rich text fields can't be prepopulated. Users must have create access to prepopulated fields. Errors during saving that are caused by field access limitations do not display error messages. | map    |         |          |
| `entityApiName`      | Required. The API name of the custom or standard object, such as "Account", "Case", "Contact", "Lead", "Opportunity", or "namespace\_\_objectName\_\_c".                                                                                                                                               | string |         |          |
| `recordTypeId`       | Non-null if recordTypes are enabled. Null means Master RecordType.                                                                                                                                                                                                                                     | string |         |          |


