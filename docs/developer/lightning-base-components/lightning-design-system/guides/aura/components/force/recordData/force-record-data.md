---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf881bc93fc436fe1c569f25ec4fdc6d8dafa60c35fb00a0811ce983db96a26f
title: Record Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/recordData/force-record-data.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 936d6a9c2a89ac99d1e99b5e58c97304c7d9e92430b7a388fd6ea288c521b05b
products:
  - Salesforce Platform
---
# Record Data

**`force:recordData`**

Provides the ability to create, read, update, and delete Salesforce records.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


A `force:recordData` component defines the parameters for accessing, modifying, or creating a record using Lightning Data Service. You have granular control on how you want to display or render the data in your custom component.

We recommend that you use the simpler `lightning:recordForm` component for accessing, modifying, or creating a record if you don't need a custom layout or custom rendering of record data.

To load a record, specify its record ID, the component attributes, and a list of fields in your custom component. You can add your custom component to a record home page in the Lightning App Builder, or as a custom action.

In the following example, the record ID is supplied by the implicit `recordId` attribute added by the `force:hasRecordId` interface. A `lightning:card` component is used to display the record data via `accountRecord` on the `targetFields` attribute.

```xml
<aura:component implements="force:hasRecordId,flexipage:availableForRecordHome">
	<aura:attribute name="accountRecord" type="Object"/>
    <aura:attribute name="recordLoadError" type="String"/>

    <force:recordData aura:id="recordLoader"
    recordId="{!v.recordId}"
    fields="Name,Description,Phone,Industry"
    targetFields="{!v.accountRecord}"
    targetError="{!v.recordLoadError}"
    />

    <div>
        <lightning:card iconName="standard:account" title="{!v.accountRecord.Name}" >
            <div class="slds-p-horizontal--small">
                <p class="slds-text-heading--medium"><lightning:formattedPhone title="Phone" value="{!v.accountRecord.Phone}" /></p>
                <p class="slds-truncate"><lightning:formattedText title="Description" value="{!v.accountRecord.Description}" /></p>
                <p class="slds-truncate"> <lightning:formattedText title="Industry" value="{!v.accountRecord.Industry}" /></p>
            </div>
        </lightning:card>
    </div>
</aura:component>
```

## Supported Objects

This component doesn't support all Salesforce standard objects. For example, the Event and Task objects are not supported.

For a list of supported objects, see the [User Interface API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm).

`force:recordData` loads data asynchronously since it may retrieve data from the server. To track when the record is loaded or changed, use the `recordUpdated` event or place a change handler on `targetRecords` or `targetFields`.

## Events

`recordUpdated`

The event fired when the record is loaded, updated, or deleted.

To see changed field values in a handler for the `recordUpdated` event, ensure that any field in the `fields` attribute is also in the page layout. Otherwise, the field changes aren't available in the handler.

The `recordUpdated` event returns the following parameters.

| Parameter     | Type   | Description                                                                                                      |
| ------------- | ------ | ---------------------------------------------------------------------------------------------------------------- |
| changeType    | string | The type of change that fired the event, with values corresponding to "ERROR, "LOADED", "REMOVED", or "CHANGED". |
| changedFields | object | The fields that are updated on the record when the changeType is "CHANGED".                                      |

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/data_service.htm).



**Specifications**



