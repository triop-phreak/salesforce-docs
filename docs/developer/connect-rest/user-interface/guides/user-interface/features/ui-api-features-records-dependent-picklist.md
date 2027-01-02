---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76a90b025b0936a13d2c14db3011a2cc64c161fd63143718b0263aaffe670eeb
title: Build UI for Picklists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records-dependent-picklist.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-dependent-picklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcb26df4945fa14d64d80c02a78a640060d3e6a5166af235d6e67700e69eb33b
products:
  - Salesforce Platform
---

# Build UI for Picklists

User Interface API exposes properties and resources that make it easy for a client to build picklists and dependent picklists.

Picklists are complicated UI elements, and dependent picklists are especially tricky. The values in a dependent picklist field are filtered based on the selection in another field, called a controlling field. A controlling field can be a picklist field or a checkbox field. For example, imagine a Continents picklist that controls a Countries picklist that controls a Cities picklist and a Languages picklist field.

Dependent picklists exist in a field dependency tree that shows a hierarchy of controlling and dependent fields. Each node in the tree can have any number of child nodes. To build UI, you need to know the complete hierarchy.

![Field dependency tree diagram](https://developer.salesforce.com/media/user-interface/field_dependency_tree.png)

An object can have any number of field dependency trees. User Interface API exposes the collection of field dependency trees in a single property on each object called `dependentFields`. Each dependent field has a `controllingFields` property that lists the fields that control it. User Interface API also provides a batch resource to get all picklist values for a record type: [`/ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType).

## Check for Picklists

To build UI to create, display, edit, and delete records, make a request to one of the User Interface API resources. The response from each of these resources includes an Object Info response body, which contains the object metadata, including information about picklists.

- [Get Record Data and Object Metadata](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordUis)
- [Get Object Metadata](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getObjectInfo)
- [Get Default Values to Create a Record](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordCreateDefaults)
- [Get Default Values to Clone a Record](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordCloneDefaults)

1.  Parse the response for each field’s `dataType`. If the `dataType`is `Picklist` or `MultiPicklist`, the field is a picklist.
2.  If you find a picklist, grab the `recordTypeId`, you’ll use it in a request to get the picklist values.
3.  Parse the response for dependent picklists. If the field is a picklist and if the `controllingFields` property is non-null, the field is a dependent picklist.
4.  If the field is a dependent picklist, look at the `dependentFields` property on the object to see the tree structure of the object’s dependent and controlling fields. A dependent picklist can depend on (be controlled by) standard or and custom picklists and checkboxes.

```nolang
{
  ...
  "dependentFields" : {
    "Continents__c" : {
      "Countries__c" : {
        "Cities__c" : { },
        "Languages__c" : { },
      }
    }
  },
  ...
 "fields" : {
     "AccountSource" : {
      ...
      "controllingFields" : [ ],
      ...
      "dataType" : "Picklist",
      ...
     },
    "Cities__c" : {
      ...
      "controllingFields" : [ "Countries__c", "Continents__c" ],
      ...
      "dataType" : "Picklist",
      ...
    },
    "Continents__c" : {
      ...
      "controllingFields" : [ ],
      ...
      "dataType" : "Picklist",
      ...
    },
    "Countries__c" : {
      ...
      "controllingFields" : [ "Continents__c" ],
      ...
      "dataType" : "Picklist",
      ...
    },
    "Languages__c" : {
      ...
      "controllingFields" : [ "Countries__c", "Continents__c" ],
      ...
      "dataType" : "Picklist",
      ...
    },
...
  "recordTypeInfos" : {
    "012000000000000AAA" : {
      ...
      "recordTypeId" : "012000000000000AAA"
    }
  },
  ...
}
```

Here’s a bit more info about the dependent and controlling fields properties.

- `{Object}.dependentFields`—A map of the dependent fields tree structure. Each nested object is another Map\<String, Object\>. When the object is empty, it indicates a leaf of the tree, which is a field that doesn’t control other fields. An object can have multiple independent trees, which means this property can have multiple root objects.

  Imagine an object with the picklists Continents**c, Countries**c, and Cities**c. Continents**c is the root. Cities**c is a leaf. Continents**c and Countries**c are controlling fields. Countries**c and Cities\_\_c are dependent picklists.

- `{Field}.controllingFields`—If this field is a dependent picklist, this property is a collection of fields that control the values in the picklist. When there’s a hierarchy of controlling fields, the collection starts with the immediate parent and moves up the tree.

## Get Picklist Values

You know that the object has picklists, you know whether it has dependent picklists, and you know how the dependent picklists are controlled. It’s time to get the picklist values.

1.  Do one of the following:

    - To retrieve the values for all picklists of a record type, make a request to [`GET /ui-api/object-info/${objectApiName}/picklist-values/${recordTypeId}`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType). It’s handy to retrieve the values in a batch instead of requesting them for each field.
    - To get the values for a single picklist, make a request to [`GET /ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}/{fieldApiName}`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues).

2.  Get the values for independent picklists.

    1.  To determine whether a picklist is independent, look at the `{Field}.controllingFields` property. If the property is empty, the picklist is independent.

        **tip:** If the `controllerValues` property is empty, like it is for the `AccountSource` field in the following example, the field isn’t necessarily independent. If the controlling field is protected by field-level security (FLS), it doesn’t appear in the `controllerValues` property.

    2.  To populate a picklist in the UI, use the field’s `label` and `value` properties.

3.  Get the values for dependent picklists.

    1.  If a picklist is dependent, its `controllerValues` property lists the values and indexes of its controlling field (except when the immediate controlling field is protected by FLS). The indexes are used in the `validFor` property to indicate which controlling field values map to which picklist value. For example, in `controllerValues`, `Italy` has index `5`. In the `values.validFor` property, you see that `Rome` is valid for index `5`.
    2.  To populate a picklist in the UI, use the field’s `label` and `value` properties.

```nolang
{
  "picklistFieldValues" : {
    "AccountSource" : {
      "controllerValues" : { },
      "defaultValue" : null,
      "url" : "/services/data/v69.0/ui-api/object-info/account/picklist-values/012000000000000AAA/AccountSource",
      "values" : [ {
        "attributes" : null,
        "label" : "Advertisement",
        "validFor" : [ ],
        "value" : "Advertisement"
      }, {
        "attributes" : null,
        "label" : "Employee Referral",
        "validFor" : [ ],
        "value" : "Employee Referral"
      },
     ...
    }
    "Cities__c" : {
      "controllerValues" : {
        "Australia" : 0,
        "Brazil" : 1,
        "China" : 2,
        "Colombia" : 3,
        "France" : 4,
        "Italy" : 5,
        "Mexico" : 6,
        "New Zealand" : 7,
        "Nigeria" : 8,
        "Senegal" : 9,
        "South Korea" : 10,
        "US" : 11
      },
      "defaultValue" : null,
      "url" : "/services/data/v69.0/ui-api/object-info/account/picklist-values/012000000000000AAA/Cities__c",
      "values" : [ {
        "attributes" : null,
        "label" : "Cali",
        "validFor" : [ 3 ],
        "value" : "Cali"
      }, {
        "attributes" : null,
        "label" : "Chicago",
        "validFor" : [ 11 ],
        "value" : "Chicago"
      }, {
        "attributes" : null,
        "label" : "Dakar",
        "validFor" : [ 9 ],
        "value" : "Dakar"
      }, {
        "attributes" : null,
        "label" : "Lagos",
        "validFor" : [ 8 ],
        "value" : "Lagos"
      }, {
        "attributes" : null,
        "label" : "Los Angeles",
        "validFor" : [ 11 ],
        "value" : "Los Angeles"
      }, {
        "attributes" : null,
        "label" : "Oaxaca",
        "validFor" : [ 6 ],
        "value" : "Oaxaca"
      }, {
        "attributes" : null,
        "label" : "Wellington",
        "validFor" : [ 7 ],
        "value" : "Wellington"
      } ]
    },

```

## Record Viewer Sample App

To view sample code that parses a response and displays dependent picklists, check out the [Record Viewer](https://github.com/forcedotcom/RecordViewer) sample app on GitHub. To contribute to the app, fork it and submit a pull request. We love to see what people do with User Interface API.

**See Also**

- [User Interface API Sample Apps](https://developer.salesforce.com/docs/platform/user-interface/get-started/ui-api-get-started-sample-apps.md)
- [Get Values for a Picklist Field](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues)
- [Get Values for All Picklist Fields of a Record Type](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType)
