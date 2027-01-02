---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228975b62603bda0b9676dcef4df3e30e4f038495ff9fd5b185108e7b047fe90
title: Edit Custom Content Type Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-edit-custom-content-type-sample.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-edit-custom-content-type-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97045087452f0fd5094166a55dbb3ef0411b52491b4a4cd6079c920617656579
products:
  - Salesforce CMS
---
# Edit Custom Content Type Sample

Add new fields or change the properties of existing fields in custom content types using Metadata API or Tooling API. This sample adds a registration URL node to an event custom content type.

**note:** This sample is for use with Tooling API. Tooling API and Metadata API ensure that changes to custom content types are backward compatible to prevent breaking existing content. To edit custom content types with a graphical user interface, use the [CMS Content Type Manager](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G5spmUAB) app from AppExchange.

## Definition File for Event Type in JSON

This sample `ManagedContentType` JSON object defines an event custom content type.

```javascript
{
"Metadata" : {
    "description" : "Information about upcoming events",
    "developerName" : "demoMct",
    "managedContentNodeTypes" : [ {
      "helpText" : "The title of this event.",
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Event Name",
      "nodeName" : "title",
      "nodeType" : "NAMEFIELD",
      "placeholderText" : "Enter Event Name Here"
    }, {
      "helpText" : "Event Image",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event Image",
      "nodeName" : "bannerImage1",
      "nodeType" : "IMG",
      "placeholderText" : "Upload a Image here"
    }, {
      "helpText" : "Time at which the event starts.",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event Start Time",
      "nodeName" : "startTime",
      "nodeType" : "DATETIME",
      "placeholderText" : null
    }, {
      "helpText" : "Time at which the event ends.",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event End Time",
      "nodeName" : "endTime",
      "nodeType" : "DATETIME",
      "placeholderText" : null
    }, {
      "helpText" : "Venue of the Event",
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Event Venue",
      "nodeName" : "address",
      "nodeType" : "MTEXT",
      "placeholderText" : "Enter Venue address here."
    }, {
      "helpText" : null,
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Additional Details  and Contact Information",
      "nodeName" : "details",
      "nodeType" : "RTE",
      "placeholderText" : "Enter any additional details here."
    }],
    "masterLabel" : "Event",
    "urls" : null
  }
}
```

## Definition File for Edited Event Type in JSON

This sample `ManagedContentType` JSON object adds a registration URL node to enhance the event custom content type.

```javascript
{
"Metadata" : {
    "description" : "Information about upcoming events",
    "developerName" : "demoMct",
    "managedContentNodeTypes" : [ {
      "helpText" : "The title of this event.",
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Event Name",
      "nodeName" : "title",
      "nodeType" : "NAMEFIELD",
      "placeholderText" : "Enter Event Name Here"
    }, {
      "helpText" : "Event Image",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event Image",
      "nodeName" : "bannerImage1",
      "nodeType" : "IMG",
      "placeholderText" : "Upload a Image here"
    }, {
      "helpText" : "Time at which the event starts.",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event Start Time",
      "nodeName" : "startTime",
      "nodeType" : "DATETIME",
      "placeholderText" : null
    }, {
      "helpText" : "Time at which the event ends.",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Event End Time",
      "nodeName" : "endTime",
      "nodeType" : "DATETIME",
      "placeholderText" : null
    }, {
      "helpText" : "Venue of the Event",
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Event Venue",
      "nodeName" : "address",
      "nodeType" : "MTEXT",
      "placeholderText" : "Enter Venue address here."
    }, {
      "helpText" : null,
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Additional Details  and Contact Information",
      "nodeName" : "details",
      "nodeType" : "RTE",
      "placeholderText" : "Enter any additional details here."
    }, **{
      "helpText" : "Registration URL of the Event",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Registration URL",
      "nodeName" : "regUrl",
      "nodeType" : "URL",
      "placeholderText" : "Enter registration URL here."
    } **],
    "masterLabel" : "Event",
    "urls" : null
  }
}
```

## New Field

In the Salesforce CMS workspace, the edited event custom content type shows the new field.

![New field in the event custom content type](https://developer.salesforce.com/docs/media/cms_edit_content_type_example.png)

## Considerations for Editing Custom Content Types

When editing a custom content type, these changes aren’t allowed.

- Removing a node where the `isRequired` property is set to `true`
- Changing the `isRequired` property from `false` to `true`
- Adding a node with `isRequired` set to `true`
- Changing a node’s `nodeType` or `nodeName` property
