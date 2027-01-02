---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6966e20ca34a9823eb2ceac936e60f26bc7956c485846e12d00cdd6b06fcb1ee
title: Navigate To Related List (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/navigateToRelatedList/force-navigate-to-related-list.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-navigate-to-related-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e16de824849948f35eb3998e4d309a52deed5aaebbb843228177a209cdbc2505
products:
  - Salesforce Platform
---
# Navigate To Related List (Beta)

**`force:navigateToRelatedList`**

Navigates to the related list specified by `parentRecordId`.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


**note:** `force:navigateToRelatedList` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

This event enables you to navigate to the related list specified by `parentRecordId`.

We recommend using the `lightning:navigation` component with the `standard__recordRelationshipPage` page type instead.

For more information, see the [Lightning Aura Components Developer Guide](http://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation.htm).

To navigate to a related list, set the parent record ID on the `parentRecordId` attribute and fire the event.

This example displays the related cases on a record and assumes that your component implements the `force:hasRecordId` and `flexipage:availableForRecordHome` interfaces. It uses the `recordId` attribute provided by the `force:hasRecordId` interface. Implementing these interfaces means that you can drag-and-drop the component to the record pages you want via the Lightning App Builder, such that it can navigate to related cases on an account record or contact record page, or any other record pages that support the case related list.

```javascript
gotoRelatedList : function (component, event, helper) {
    var relatedListEvent = $A.get("e.force:navigateToRelatedList");
    relatedListEvent.setParams({
        "relatedListId": "Cases",
        "parentRecordId": component.get("v.recordId")
    });
    relatedListEvent.fire();
}
```

Each object supports a subset of related lists. The page layout editor shows the related lists supported for each object. For example, account records support these related lists: `Assets`, `Cases`, `Contacts`, `Opportunities`, among many others.

However, not all related lists are automatically available in your org. For example, the Contacts to Multiple Accounts feature must be enabled for the “Related Contacts” (`AccountContactRelations`) related list to be available. To identify the `relatedListId` value of a related list, navigate to the related list and observe the URL token `/rlName/<relatedListId>/view` that’s appended to the Salesforce URL. However, don’t hard code the URL token in your component markup or JavaScript code as it might change in future releases.

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**

## Attributes

| Name             | Description                                                                                                                                                                                                                                                   | Type   | Default | Required                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `entityApiName`  | The API name of the related list.                                                                                                                                                                                                                             | string |         |                                              |
| `parentRecordId` | The ID of the parent record.                                                                                                                                                                                                                                  | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `relatedListId`  | The API name of the related list to display. For standard objects it is typically the related list's entity api name in plural form, such as 'Contacts' or '​Opportunitie​s'. For custom objects it takes the form of '{​YourCustom​Relationship​Label}\_\_r' | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


