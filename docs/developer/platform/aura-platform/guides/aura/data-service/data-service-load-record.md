---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7b8db8f6529c70fe88eec4675e7c31e023838c0d43ed3c485faa91e5919f9e0
title: Loading a Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/data-service/data-service-load-record.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-load-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2933f8115cf8513539ce0a5a4dfb47a01f66c5ee7852a82262a22aee0ec84d9
products:
  - Salesforce Platform
---

# Loading a Record

Loading a record can be accomplished entirely in markup using `lightning:recordForm`. If you need a custom layout, use `lightning:recordViewForm`. If you need more customization than the form-based components allow for viewing record data, use `force:recordData`.

## Display a Record Using `lightning:recordForm`

To display a record using `lightning:recordForm`, provide the record ID and the object API name. Additionally, provide fields using either the `fields` or `layoutType` attribute. You can display a record in two modes using the `mode` attribute.

### view

Loads the form using output fields with inline editing enabled. Editable fields have edit icons. If a user clicks an edit icon, editable fields in the form become editable, and the form displays Cancel and Save buttons. This is the default mode when a record ID is provided.

### readonly

Loads the form with output fields only. The form doesn’t include edit icons or Cancel and Save buttons.

This example displays an account record in view mode using the compact layout, which includes fewer fields than the full layout. The `columns` attribute displays the record fields in two columns that are evenly sized. Update the record ID with your own.

```xml
<aura:component>
    <lightning:recordForm
        recordId="001XXXXXXXXXXXXXXX"
        objectApiName="Account"
        layoutType="Compact"
        columns="2"/>
</aura:component>
```

To display the field values on a record page, implement the `flexipage:availableForRecordHome` and `flexipage:hasRecordId`. The component automatically inherits the record ID.

This example displays read-only values for the account’s `Name` and `Industry` fields. Add this example to an account record page.

```xml
<aura:component implements="flexipage:availableForRecordHome,force:hasRecordId">
    <aura:attribute name="recordId" type="String" />
    <aura:attribute name="fields" type="String[]" default="['Name','Industry']" />
    <lightning:recordForm recordId="{!v.recordId}" 
                          objectApiName="Account"
                          mode="readonly"
                          fields="{!v.fields}" />
```

If you provide both `fields` and `layoutType` attributes, the display order of the fields is not guaranteed. To specify the field order, use `fields` without the `layoutType` attribute. Alternatively, use the `lightning:recordViewForm` component as shown in the next section.

## Display a Record with a Custom Layout Using `lightning:recordViewForm`

To display a read-only record with a custom layout, use the `lightning:recordViewForm` component. To compose a form field, use `lightning:outputField` components, which maps to a Salesforce field by using the `fieldName` attribute. Including individual fields lets you style a custom layout using the Lightning Design System utility classes, such as the grid system.

```xml
<aura:component>
    <lightning:recordViewForm recordId="001XXXXXXXXXXXXXXX" 
                              objectApiName="Account">
    <div class="slds-grid">
        <div class="slds-col slds-size_2-of-3">
            <lightning:outputField fieldName="Name" />
            <lightning:outputField fieldName="Phone" />
        </div>
        <div class="slds-col slds-size_1-of-3">
            <lightning:outputField fieldName="Industry" />
            <lightning:outputField fieldName="AnnualRevenue" />
        </div>
    </div>
</lightning:recordViewForm>
</aura:component>
```

If you require more customization when displaying a record than what `lightning:recordForm` and `lightning:recordViewForm` allow, consider using `force:recordData`.

## Display Record Data in a Custom User Interface Using `force:recordData`

`force:recordData` enables granular customization, including providing your own component to load data. To load a record using Lightning Data Service, add the `force:recordData` tag to your component and specify:

-   The ID of the record to load
-   A component attribute to assign the loaded record
-   A list of fields to load

To specify a list of fields to load, use the `fields` attribute. For example, `fields="Name,BillingCity,BillingState"`.

Alternatively, you can specify a layout using the `layoutType` attribute. All fields on that layout are loaded for the record. The layout depends on the page layout assignment for the profile. For example, if a user using the Marketing User profile is assigned the default account layout, all fields on that layout are available to that user. Layouts are typically modified by administrators, so `layoutType` isn’t as flexible as `fields` when you want to request specific fields. Loading record data using `layoutType` allows your component to adapt to layout definitions. Valid values for `layoutType` are `FULL` and `COMPACT`.

**note:** We recommend that you use the `fields` attribute instead of `layoutType`. Use `layoutType` only if you want the administrator, not the component, to control the fields that are provisioned. The component must handle receiving every field that is assigned to the layout for the context user.

To get a field from an object regardless of whether an admin has included it in a layout, use the `fields` attribute and request the field by name.

`targetRecord` is populated with the current record, containing the fields relevant to the requested `layoutType` or the fields listed in the `fields` attribute. `targetFields` is populated with a simplified view of the loaded record. For example, for the `Name` field, `v.targetRecord.fields.Name.value` is equivalent to `v.targetFields.Name`.

## Loading a Record

The following example illustrates the essentials of loading a record using `force:recordData`. This component can be added to a record home page in the Lightning App Builder, or as a custom action. The record ID is supplied by the implicit `recordId` attribute added by the `force:hasRecordId` interface.

`ldsLoad.cmp`

```xml
<aura:component implements="flexipage:availableForRecordHome, force:lightningQuickActionWithoutHeader, force:hasRecordId">

    <aura:attribute name="record" type="Object"/>
    <aura:attribute name="simpleRecord" type="Object"/>
    <aura:attribute name="recordError" type="String"/>

    <force:recordData aura:id="recordLoader"
      fields="Name,BillingCity,BillingState,Industry"
      recordId="{!v.recordId}"
      targetFields="{!v.simpleRecord}"
      targetError="{!v.recordError}"
      recordUpdated="{!c.handleRecordUpdated}"
      />

    <!-- Display a lightning card with details about the record -->
    <div class="Record Details"> 
    <lightning:card iconName="standard:account" title="{!v.simpleRecord.Name}" >
        <div class="slds-p-horizontal--small">
            <p class="slds-text-heading--small">
                <lightning:formattedText title="Billing City" value="{!v.simpleRecord.BillingCity}" /></p>
            <p class="slds-text-heading--small">
                <lightning:formattedText title="Billing State" value="{!v.simpleRecord.BillingState}" /></p>
        </div>
    </lightning:card>
    </div>

    <!-- Display Lightning Data Service errors, if any -->
    <aura:if isTrue="{!not(empty(v.recordError))}">
        <div class="recordError">
            {!v.recordError}</div>
    </aura:if>
</aura:component>
```

When you use the `fields` attribute, the `targetFields` attribute returns the record’s `Id` and `SystemModstamp` fields, in addition to the fields you requested. In this example, `{!v.simpleRecord}` returns:

```javascript
{
  "Id":"0011a0000000000000",
  "Name":"Salesforce",
  "SystemModstamp":"2020-06-14T23:44:43.000Z",
  "BillingCity":"San Franscisco",
  "BillingState":"CA",
  "Industry":"Technology"
}
```

`ldsLoadController.js`

```javascript
({
    handleRecordUpdated: function(component, event, helper) {
        var eventParams = event.getParams();
        if(eventParams.changeType === "LOADED") {
           // record is loaded (render other component which needs record data value)
            console.log("Record is loaded successfully.");
            console.log("You loaded a record in " + 
                        component.get("v.simpleRecord.Industry"));
        } else if(eventParams.changeType === "CHANGED") {
            // record is changed
        } else if(eventParams.changeType === "REMOVED") {
            // record is deleted
        } else if(eventParams.changeType === "ERROR") {
            // there’s an error while loading, saving, or deleting the record
        }
    }
})
```

When the record loads or updates, to access the record fields in the JavaScript controller, use the `component.get("v.simpleRecord.fieldName")` syntax.

`force:recordData` loads data asynchronously by design since it may go to the server to retrieve data. To track when the record is loaded or changed, use the `recordUpdated` event as shown in the previous example. Alternatively, you can place a change handler on the attribute provided to `targetRecord` or `targetFields`.

**See Also**  


-   [*Component Library*: `lightning:recordForm`](https://developer.salesforce.com/docs/component-library/bundle/lightning:recordForm/documentation)
-   [*Component Library*: `lightning:recordViewForm`](https://developer.salesforce.com/docs/component-library/bundle/lightning:recordViewForm/documentation)
-   [Configure Components for Lightning Experience Record Pages](https://developer.salesforce.com/docs/platform/aura-platform/components/components-config-for-app-builder-record-home.md)
-   [Configure Components for Record-Specific Actions](https://developer.salesforce.com/docs/platform/aura-platform/components/components-using-lex-s1-config-action-recordid.md)

