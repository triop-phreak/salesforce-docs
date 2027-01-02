---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a57c4b811e219ba923ff3bbb3e2de795a28938ce398d55045b42603fd3a7fee5
title: Create via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_create.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e487e324d19088ad92c8e80c168574b9bc97bed50bad6ab5765e79e4c5ccba81
products:
  - Marketing Cloud Engagement
---
# Create via WSProxy

Creates a single item or several items of the same type in a single call.

## Syntax

`createItem(objectType, properties, options)`

`createBatch(objectType, properties, options)`

## Properties

The `createItem()` and `createBatch()` methods have the properties listed in this table.

| Name         | Type            | Description                                                                                                                                          |
| ------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `objectType` | String          | Required. The object type to perform the action on, such as `Email` or `DataExtension`.                                                              |
| `properties` | Object or Array | Required. An object that represents the fields and values to set on the object. For `createBatch()`, an array of objects instead of a single object. |
| `options`    | Object          | The properties to set in the `CreateOptions` object.                                                                                                 |

## Examples

These examples show how to use the `createItem()` and `createBatch()` methods to create different types of objects.

### Create a Data Extension

This example creates a simple data extension that contains an `ID` and a `Name` field.

```js
var prox = new Script.Util.WSProxy();

var guid = Platform.Function.GUID();
var name = "my test de - " + guid;

var de = {
  Name: name,
  CustomerKey: guid,
  Description: "Another DE added via SSJS",
  Fields: [
    {
      FieldType: "Text",
      Name: "ID",
      MaxLength: 36,
      IsPrimaryKey: true,
      IsNillable: false,
      IsRequired: true,
    },
    {
      FieldType: "Text",
      Name: "Name",
      MaxLength: 200,
    },
  ],
  CategoryID: 101377,
};

var res = prox.createItem("DataExtension", de);
```

### Create Multiple Data Extensions

This example uses the `createBatch` function to create two similar data extensions.

```js
var prox = new Script.Util.WSProxy();
var guid = Platform.Function.GUID();
var name = "my test de - 1 - " + guid;

var de1 = {
  Name: name,
  CustomerKey: guid,
  Description: "Another DE added via SSJS",
  Fields: [
    {
      FieldType: "Text",
      Name: "ID",
      MaxLength: 36,
      IsPrimaryKey: true,
      IsNillable: false,
      IsRequired: true,
    },
    {
      FieldType: "Text",
      Name: "Name",
      MaxLength: 200,
    },
  ],
  CategoryID: 101377,
};
guid = Platform.Function.GUID();
name = "my test de - 2 - " + guid;

var de2 = {
  Name: name,
  CustomerKey: guid,
  Description: "Another DE added via SSJS",
  Fields: [
    {
      FieldType: "Text",
      Name: "ID",
      MaxLength: 36,
      IsPrimaryKey: true,
      IsNillable: false,
      IsRequired: true,
    },
    {
      FieldType: "Text",
      Name: "Name",
      MaxLength: 200,
    },
  ],
  CategoryID: 101377,
};
var res = prox.createBatch("DataExtension", [de1, de2]);
```

In both single and batch operations, the results contain three properties: `Status`, `RequestID`, and `Results`. The `createItem()` method returns one item, and the `createBatch()` method returns one item for each object that you pass to the method.

```json
{
  "Status": "OK",
  "RequestID": "fb768ddc-6670-4183-8b9d-4f0d5518bb2e",
  "Results": [...]
}
```

### Create an Automation

This example creates a scheduled automation with an activity.

```js
<script runat="server">
  try {
    /* Initialize the WSProxy Object */
    var api = new Script.Util.WSProxy();

    /* Set ClientID */
    api.setClientId({
      "ID": Platform.Function.AuthenticatedMemberID(),
      "UserID": Platform.Function.AuthenticatedEmployeeID()
    });

    /* Build Query Object */
    var automation = {
      "Name": "Example Automation",
      "CustomerKey": "ExampleAutomation",
      "Description": "My Automation Example",
      "AutomationTasks": [
        {
          "Name": "Task 1",
          "Activities": [
            {
              "ObjectID": "a582746c-4e38-4552-b810-d6eaeb76ed2d",
              "Name": "Query 1",
              "ActivityObject": {
                "__Type__": "QueryDefinition",
                "ObjectID": "a582746c-4e38-4552-b810-d6eaeb76ed2d",
                "Name": "Example Query Activity",
                "CustomerKey": "ExampleQueryActivity"
              }
            }
          ]
        }
      ],
      "AutomationType": "Scheduled"
    };

    /* Create via API */
    var result = api.createItem('Automation', automation);
    Platform.Response.Write(Platform.Function.Stringify(result));
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  };
</script>
```

The response includes information about the automation.

```json
{
  "Status": "OK",
  "RequestID": "eb0dccf7-ce17-4f9b-9427-fffc8c4cf034",
  "Results": [
    {
      "NewID": 0,
      "NewObjectID": "9c825220-6f2f-40f2-95c2-e44909afed87",
      "PartnerKey": null,
      "Object": {
        "Schedule": null,
        "AutomationTasks": [
          {
            "AutomationTaskType": null,
            "Name": null,
            "Description": null,
            "Automation": null,
            "Sequence": 0,
            "Activities": [null],
            "Client": null,
            "PartnerKey": null,
            "PartnerProperties": null,
            "CreatedDate": "0001-01-01T00:00:00.000",
            "ModifiedDate": null,
            "ID": 0,
            "ObjectID": null,
            "CustomerKey": null,
            "Owner": null,
            "CorrelationID": null,
            "ObjectState": null,
            "IsPlatformObject": false
          }
        ],
        "IsActive": true,
        "AutomationSource": null,
        "Status": 0,
        "Notifications": null,
        "ScheduledTime": "0001-01-01T00:00:00.000",
        "AutomationType": "Scheduled",
        "UpdateModified": false,
        "LastRunInstanceID": null,
        "CreatedBy": 0,
        "CategoryID": null,
        "LastRunTime": "0001-01-01T00:00:00.000",
        "LastSaveDate": "0001-01-01T00:00:00.000",
        "ModifiedBy": 0,
        "RecurrenceID": null,
        "LastSavedBy": 0,
        "InteractionObjectID": null,
        "Name": "Example Automation",
        "Description": "My Automation Example",
        "Keyword": null,
        "Client": {
          "ID": 987654,
          "ClientID1": 0,
          "PartnerClientKey": null,
          "UserID": 998877665,
          "PartnerUserKey": null,
          "CreatedBy": 0,
          "ModifiedBy": 0,
          "EnterpriseID": 0,
          "CustomerKey": null,
          "CustomerID": null
        },
        "PartnerKey": null,
        "PartnerProperties": [{ "Name": "AutomationType", "Value": "Scheduled" }],
        "CreatedDate": "0001-01-01T00:00:00.000",
        "ModifiedDate": null,
        "ID": 0,
        "ObjectID": "9c825220-6f2f-40f2-95c2-e44909afed87",
        "CustomerKey": "ExampleAutomation",
        "Owner": null,
        "CorrelationID": null,
        "ObjectState": null,
        "IsPlatformObject": false
      },
      "CreateResults": null,
      "ParentPropertyName": null,
      "StatusCode": "OK",
      "StatusMessage": null,
      "OrdinalID": 0,
      "ErrorCode": 0,
      "RequestID": null,
      "ConversationID": null,
      "OverallStatusCode": null,
      "RequestType": "Synchronous",
      "ResultType": null,
      "ResultDetailXML": null
    }
  ]
}
```
