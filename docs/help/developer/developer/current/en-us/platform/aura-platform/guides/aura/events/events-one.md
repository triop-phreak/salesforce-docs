---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3602166c3ed3dfbc092355bdcee23e186220fc4506932f5160816d51f0c6596
title: Events Handled in the Salesforce Mobile App and Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/events/events-one.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/events-one.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1df1c86838b1c7d7ff789a2577d6787b08043ef26d94399764e6930174aec04
products:
  - Salesforce Platform
---

# Events Handled in the Salesforce Mobile App and Lightning Experience

The Salesforce mobile app and Lightning Experience handle some events, which you can fire in your Aura component.

If you fire one of these `force` or `lightning` events in your Lightning apps or components outside of the Salesforce mobile app or Lightning Experience:

-   You must handle the event by using the `<aura:handler>` tag in the handling component.
-   Use the `<aura:registerEvent>` or `<aura:dependency>` tags to ensure that the event is sent to the client, when needed.

|**Event Name**|**Description**|
|--------------|---------------|
|`force:closeQuickAction`|Closes a quick action panel. Only one quick action panel can be open in the app at a time.|
|`force:createRecord`|Opens a page to create a record for the specified `entityApiName`, for example, “Account” or “myNamespace__MyObject__c”.|
|`force:editRecord`|Opens the page to edit the record specified by `recordId`.|
|`force:navigateToComponent` (Beta)|Navigates from one Aura component to another.|
|`force:navigateToList`|Navigates to the list view specified by `listViewId`.|
|`force:navigateToObjectHome`|Navigates to the object home specified by the `scope` attribute.|
|`force:navigateToRelatedList`|Navigates to the related list specified by `parentRecordId`.|
|`force:navigateToSObject`|Navigates to an sObject record specified by `recordId`.|
|`force:navigateToURL`|Navigates to the specified URL.|
|`force:recordSave`|Saves a record.|
|`force:recordSaveSuccess`|Indicates that the record has been successfully saved.|
|`force:refreshView`|Reloads the view.|
|`force:showToast`|Displays a toast notification with a message. (Not available on login pages.)|
|`lightning:openFiles`|Opens one or more file records from the ContentDocument and ContentHubItem objects.|

## Customizing Client-Side Logic for the Salesforce Mobile App, Lightning Experience, and Standalone Apps

Since the Salesforce mobile app and Lightning Experience automatically handle many events, you have to do extra work if your component runs in a standalone app. Instantiating the event using `$A.get()` can help you determine if your component is running within the Salesforce mobile app and Lightning Experience or a standalone app. For example, you want to display a toast when a component loads in the Salesforce mobile app and Lightning Experience. You can fire the `force:showToast` event and set its parameters for the Salesforce mobile app and Lightning Experience, but you have to create your own implementation for a standalone app.

```javascript
displayToast : function (component, event, helper) {
    var toast = $A.get("e.force:showToast");
    if (toast){
        //fire the toast event in Salesforce app and Lightning Experience
        toast.setParams({
            "title": "Success!",
            "message": "The component loaded successfully."
        });
        toast.fire();
    } else {
        //your toast implementation for a standalone app here
    }
}
```

**See Also**  


-   [aura:dependency](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-tag-dependency.md)
-   [Fire Component Events](https://developer.salesforce.com/docs/platform/aura-platform/guide/events-component-fire.md)
-   [Fire Application Events](https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-fire.md)

