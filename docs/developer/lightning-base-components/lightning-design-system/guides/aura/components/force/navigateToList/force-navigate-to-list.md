---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9beceff140e033a3e0d33ccd8623e8c2cff4feb7f75227b83e4fdd0f0948eb48
title: Navigate To List (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/navigateToList/force-navigate-to-list.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-navigate-to-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 605e2598921f35619cc38c853fd23bbcda28bb41761eb83778948a332008332c
products:
  - Salesforce Platform
---
# Navigate To List (Beta)

**`force:navigateToList`**

Navigates to the list view specified by `listViewId`.

This event is deprecated. We recommend using the [`lightning:navigation` component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation.html) with the `standard__objectPage` page type instead.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


**note:** `force:navigateToList` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

This event enables you to navigate to the list view specified by `listViewId`.

We recommend using `lightning:navigation` component with the `standard__objectPage` page type instead.
For more information, see the [Lightning Aura Components Developer Guide](http://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation.htm).

To navigate to a list view, set the list view ID on the `listViewId` attribute and fire the event. This example displays the list views for contacts.

```javascript
gotoList : function (component, event, helper) {
    var action = component.get("c.getListViews");
    action.setCallback(this, function(response){
        var state = response.getState();
        if (state === "SUCCESS") {
            var listviews = response.getReturnValue();
            var navEvent = $A.get("e.force:navigateToList");
            navEvent.setParams({
                "listViewId": listviews.Id,
                "listViewName": null,
                "scope": "Contact"
            });
            navEvent.fire();
        }
    });
    $A.enqueueAction(action);
}
```

This Apex controller returns all list views for the contact object.

```apex
@AuraEnabled
public static List<ListView> getListViews() {
    List<ListView> listviews =
        [SELECT Id, Name FROM ListView WHERE SobjectType = 'Contact'];

    // Perform isAccessible() check here
    return listviews;
}
```

You can also provide a single list view ID by providing the list view name you want to navigate to in the SOQL query.

```sql
SELECT Id, Name FROM ListView WHERE SobjectType = 'Contact' and Name='All Contacts'
```

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**

## Attributes

| Name           | Description                                                                                                                                                        | Type   | Default | Required                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ------- | -------------------------------------------- |
| `listViewId`   | The ID of the list view to be displayed.                                                                                                                           | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `listViewName` | Specifies the name for the list view and doesn't need to match the actual name. To use the actual name that's saved for the list view, set `listViewName` to null. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `scope`        | The name of the object in the view, for example, 'Account' or 'MyObject\_\_c'                                                                                      | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


