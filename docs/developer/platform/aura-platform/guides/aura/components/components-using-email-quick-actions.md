---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 092b37339ca23dd3ad0d02dcd6c44adf9ea0960276bb37b1b6f93f8d41e6d252
title: Create an Email as a Quick Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-email-quick-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-email-quick-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3814d7a40eab297dcf25b23ab143b99b103419eadea3d3b4e72ea92bf36c609
products:
  - Salesforce Platform
---

# Create an Email as a Quick Action

In a custom component, create a button to launch the email composer with pre-populated content. To launch a record create a page with pre-populated field values, use the `lightning:pageReferenceUtils` and `lightning:navigation` components together.

These examples show you how to do this using standard actions and override actions.

Launch the QuickAction (Global) Send Email action from a custom component. Quick/Standard Actions can be called using page references and the navigation service API in any custom Aura component.

## Define Navigation Services, pageReference Utils, and Action Button

Define the navigation services, the pageReference utils, and the action button in component markup.

```nolang
<lightning:navigation aura:id="navService"/>
<lightning:pageReferenceUtils aura:id="pageRefUtil"/>
<div>
    <lightning:button label="Send an " value="Global.SendEmail" onclick="{! c.openPageRefModal}"/>
</div>
```

## Pass Attributes in `pageReference` to `navService`

Pass in the appropriate attributes in `pageReference` to `navService`.

```nolang
openPageRefModal: function (cmp, event, helper) {
        
    var navService = cmp.find("navService");
    var actionApiName = event.getSource().get('v.value');
    var pageRef = {
        type: "standard__quickAction",
        attributes: {
            apiName : actionApiName
        },
        state: {
            recordId : '003xx000004WhEiAAK',
        }
    };

    navService.navigate(pageRef);
}
```

## Add Predefined Fields Info

Allow the user to pass action field data as part of the `pageReference` attributes with the `fieldOverride` payload.

This code is an example of what a `pageReference` request could look like:

```nolang
openPageRefModal: function (cmp, event, helper) {
    var navService = cmp.find("navService");
    var actionApiName = event.getSource().get('v.value');
    var pageRef = {
        type: "standard__quickAction",
        attributes: {
            apiName : actionApiName
        },
        state: {
            recordId : '003xx000004WhTJAA0'
        }
    };
    var defaultFieldValues = {
        HtmlBody: "Monthly Review",
        Subject : "Monthly Review"
    }
    pageRef.state.defaultFieldValues = cmp.find("pageRefUtil").encodeDefaultFieldValues(defaultFieldValues);

    navService.navigate(pageRef);
}

```

## Default Email Field Values

By default, Salesforce prepopulates the To field with a contact or lead email address when you open the email action from the contact or lead record home pages. Ensure that the fields you specify in the `encodeDefaultFieldValues` function aren’t Read-Only in the Send Email global action’s layout. If the HTML Body and Subject fields are Read-Only, the email draft doesn’t include pre-populated text for those fields.

These fields are supported:

-   `FromAddress`
-   `ToAddress`
-   `CCAddress`
-   `BccAddress`
-   `Subject`
-   `HTMLBody`
-   `RelatedToId`

The `FromAddress` field is set to the logged in user's email address. The `Subject` and `HTMLBody` are not set by default.

Only fields that are available on the email quick action are supported. For example, `AttachmentId` and `ContentDocumentIds` aren't supported as they are not part of the email quick action layout.

For more information on the supported fields, see [Object Reference for the Salesforce Platform: EmailMessage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailmessage.htm).

