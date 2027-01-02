---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f00161f43313a67fbfd284e3a20a4b2cbad19e67b13cb53e6307adde5736b1b7
title: Returning Fields in the Record Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/canvas-app-vf-component-record-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-component-record-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218e593db5fe11d3815ca03887b7fef27f80dce1f4d68447f73a66314a6b2be1
products:
  - Salesforce Platform
---

# Returning Fields in the Record Object

When you use the `<apex:canvasApp>` component to display a canvas app on a Visualforce page, and that page is associated with an object (placed on the page layout, for example), you can specify fields to be returned from the related object. To do this, use the `entityFields` attribute. You can use this attribute in one of the following ways.

## Return Specific Object Fields

You can return specific object fields in the Record object by setting the `entityFields` attribute to a comma-separated list of field names. If there’s an invalid field name in the list, then that field name is ignored and the valid fields are returned in the Record object.

```nolang
<apex:canvasApp applicationName="MyApp" entityFields="Phone,Fax,BillingCity" containerId="canvasAppDiv"/>
```

returns a Record object that looks like this:

```nolang
"record":{
    "attributes":{
        "type":"Account",
        "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
        },
    "Id":"001xx000003DGWiAAO",
    "Phone":"(555) 555-5555",
    "Fax":"(555) 555-5555",
    "BillingCity":"Seattle"
    }

```

## Return All Object Fields

You can return all object fields in the Record object by setting the `entityFields` attribute to the wildcard "\*".

```nolang
<apex:canvasApp applicationName="MyApp" entityFields="*" containerId="canvasAppDiv"/>
```

returns a Record object that looks like this:

```nolang
"record":{
    "attributes":{
        "type":"Account",
        "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
        },
    "Id":"001xx000003DGWiAAO",
    "IsDeleted":false,
    "MasterRecordId":null,
    "Name":"Edge Communications",
    "Type":"Customer - Channel",
    "ParentId":null,
    "BillingStreet":"123 Main Street",
    "BillingCity":"Seattle",
    "BillingState":"WA",
    "BillingPostalCode":"98121",
    "BillingCountry":"USA",
...
    }

```

## Return the Id Field

If the `<apex:canvasApp>` component doesn’t have the `entityFields` attribute or if the attribute is blank, then only the Id field is returned in the Record object.

```nolang
<apex:canvasApp applicationName="MyApp" containerId="canvasAppDiv"/>
```

returns a Record object that looks like this:

```nolang
"record":{
    "attributes":{
        "type":"Account",
        "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
        },
    "Id":"001xx000003DGWiAAO"
    }

```

**See Also**  


-   [apex:canvasApp Component](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-component-ref.md)
-   [Record](https://developer.salesforce.com/docs/platform/canvas-framework/reference/record-object.md)
-   [Controlling Canvas App Behavior](https://developer.salesforce.com/docs/platform/canvas-framework/guide/lifecycle/canvas-controlling-app-behavior.md)

