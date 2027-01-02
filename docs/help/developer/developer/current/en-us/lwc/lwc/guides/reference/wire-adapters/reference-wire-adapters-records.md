---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e38b36befff97523dc2b9c85ba7d483596adb27c48b12d09b7d743a9c98074a
title: getRecords
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-records.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a46a5324a43f92040bd2d88ccd72f0e2b8c20ed2591a2fe4583f8a78075de56c
products:
  - Salesforce Platform
---
# `getRecords`

Use this wire adapter to get data for a batch of records at once. You can request multiple objects or different record types.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRecords } from 'lightning/uiRecordApi';

@wire(getRecords, { records: [ { recordIds: string[], fields: string[] } ] })
propertyOrFunction

@wire(getRecords, { records: [ { recordIds: string[], fields: string[], optionalFields?: string[] } ] })
propertyOrFunction


```

## User Interface API Resource

```html
GET /ui-api/records/batch/{recordIds}
```

The `getRecords` wire adapter uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_records_batch.htm), but doesn’t support all its parameters.

## Parameters

| Parameter Name | Type   | Description                                                                    | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------ | ------------------------------------------ |
| `records`      | Object | An array of record data, which can be across multiple objects or record types. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

`records` has several properties.

| `records` Property | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Required?                                  |
| ------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `recordIds`        | String[] | (At least one required) The ID of records to fetch from [supported objects](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `fields`           | String[] | An array of fields to return. If the context user doesn’t have access to a field, an error is returned. If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter. <br>Specify field names in the format `ObjectApiName.FieldName` or `ObjectApiName.JunctionIdListName`. **[Polymorphic fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm) aren't supported. Including a polymorphic field in `fields` can result in an invalid field error.** |                                            |
| `optionalFields`   | String[] | An array of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error. Specify field names in the format `ObjectApiName.FieldName` or `ObjectApiName.JunctionIdListName`.                                                                                                                                                                                                                                                                                                         |                                            |

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `results`—[Batch Results](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_batch_results.htm#ui_api_responses_batch_results)
- `error`-[`FetchResponse`](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

To get data for a single record, use [getRecord](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-record.md) instead.

**tip:** To filter by criteria and work with dynamic record IDs easily, consider using the [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/graphql/reference-graphql.md) instead.

This example loads several records using the record IDs. Replace the `recordIds` values with your own.

```javascript
import { LightningElement, wire } from "lwc";
import { getRecords } from "lightning/uiRecordApi";
import NAME_FIELD from "@salesforce/schema/User.Name";
import EMAIL_FIELD from "@salesforce/schema/User.Email";

export default class GetRecordsExample extends LightningElement {
  @wire(getRecords, {
    records: [
      {
        recordIds: ["005XXXXXXXXXXXXXXX", "005XXXXXXXXXXXXXXX"],
        fields: [NAME_FIELD],
        optionalFields: [EMAIL_FIELD],
      },
    ],
  })
  wiredRecords;
}
```

Alternatively, you can request for records across multiple objects.

```javascript
import { LightningElement, wire } from "lwc";
import { getRecords } from "lightning/uiRecordApi";
import USER_NAME_FIELD from "@salesforce/schema/User.Name";
import USER_EMAIL_FIELD from "@salesforce/schema/User.Email";
import ACCOUNT_NAME_FIELD from "@salesforce/schema/Account.Name";

export default class GetRecordsExample extends LightningElement {
  @wire(getRecords, {
    records: [
      {
        recordIds: ["005XXXXXXXXXXXXXXX"],
        fields: [USER_NAME_FIELD],
        optionalFields: [USER_EMAIL_FIELD],
      },
      {
        recordIds: ["001XXXXXXXXXXXXXXX"],
        fields: [ACCOUNT_NAME_FIELD],
      },
    ],
  })
  wiredRecords;
}
```

To work with dynamic record IDs, consider using the [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-multiple-objects.md) instead.

If you use the `getRecords` wire adapter with dynamic record IDs, we recommend that you create a `parameterObject` array that you can push your record parameters to as a single property. Using an array enables you to define record IDs and fields for multiple objects.

For example, you can retrieve contact IDs by account via an Apex controller and then pass them to the `parameterObject` array. You can also pass in your record parameters from a parent component to a child component that initializes the array.

**note:** When you call the wire adapter, the User Interface API composes a SOQL query for the request. This SOQL query has [a limit of 100k characters](https://help.salesforce.com/s/articleView?id=000333028&type=1). If you expect to exceed this limit, we recommend splitting the query into multiple queries and running them in batches.

This example shows how you can retrieve contact and user records on an account. It assumes that you retrieve the contacts on an account using an Apex controller.

```java
public with sharing class ContactsController {
  @AuraEnabled(cacheable=true)
  public static List<Contact> getContactsByAccount(Id accountId) {
    return [
            SELECT Id
            FROM Contact
            WHERE AccountId = :accountId
    ];
  }
}
```

In your JavaScript, set up the `parameterObject` array to define record IDs and fields for the contact and user records. Then, pass in the `$parameterObject` dynamic variable to the `getRecords` wire adapter.

```javascript
import { LightningElement, api, wire, track } from "lwc";
import getContacts from "@salesforce/apex/ContactsController.getContactsByAccount";
import CONTACT_NAME_FIELD from "@salesforce/schema/Contact.Name";
import USER_NAME_FIELD from "@salesforce/schema/User.Name";
import userId from "@salesforce/user/Id";

export default class DynamicIDExample extends LightningElement {
  @api recordId; //current Account's Id
  contacts = [];
  @track filteredData = [];
  parameterObject;

  @wire(getContacts, { accountId: "$recordId" })
  retrievedContacts({ error, data }) {
    if (data) {
      this.contacts = data;
      if (this.contacts.length > 0) {
        this.parameterObject = [];
        this.contacts.forEach((contact) => {
          this.parameterObject.push({
            recordIds: [contact.Id],
            fields: [CONTACT_NAME_FIELD],
          });
        });
        this.parameterObject.push({
          recordIds: [userId],
          optionalFields: [USER_NAME_FIELD],
        });
      } else if (error) {
        this.contacts = undefined;
      }
    }
  }

  @wire(getRecords, { records: "$parameterObject" })
  wiredRecords({ error, data }) {
    if (data) {
      data.results.forEach((record) => {
        this.filteredData.push({
          Name: record.result.fields.Name.value,
          Id: record.result.id,
        });
      });
    } else if (error) {
      console.log("error: ", error);
    }
  }
}
```

When you use this component on an account record page, it renders a list of contact names that are associated on the account and the username of the account owner.


```html
<template>
  <lightning-card title="DynamicIDExample" icon-name="standard:contact">
    <div class="slds-var-m-around_medium">
      <template lwc:if={filteredData}>
        <template for:each={filteredData} for:item="record">
          <p key={record.Id}>{record.Name}</p>
        </template>
      </template>
      <template lwc:elseif={errors}>
        <c-error-panel errors={errors}></c-error-panel>
      </template>
    </div>
  </lightning-card>
</template>
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has several examples that demonstrate `getRecords` usage. Look for components that start with `wireGetRecords`, such as [`wireGetRecordsDifferentTypes` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/wireGetRecordsDifferentTypes).

## Error Handling

`getRecords` returns errors in the `error` property. For example, you get a 400 Bad Request error if you pass in an invalid field name to the `fields` or `optionalFields` array.

```json
{
  "status": 400,
  "body": {
    "message": "Expected '.' in all qualified names: badFieldName is invalid",
    "statusCode": 400,
    "errorCode": "ILLEGAL_QUERY_PARAMETER_VALUE",
    "id": "1369078084"
  },
  "headers": {},
  "ok": false,
  "statusText": "Bad Request",
  "errorType": "fetchResponse"
}
```

If the response status returns a 200 success code but a subrequest returns a `statusCode` of 400 or another non-200 error code, the network response returns `hasErrors:true`, but this property isn't returned as part of `data`.

To identify errors in a subrequest, check the `data.results` object.

- If the subrequest returns a 200 success code, the `results.result` object contains record data with the requested fields.
- If the subrequest returns a non-200 error code or 400 error code, the `results.result` object contains the `errorCode` and `message` properties.

For example, you get an overall 200 success code if you request two records - a record with valid fields and a record with an invalid ID. Although the subrequest for the first record is returned with a 200 success code, the subrequest for the second record is returned with a 400 error code.

```json
{
  "results": [
    {
      "statusCode": 200,
      "result": {
        "apiName": "Contact",
        "childRelationships": {},
        "fields": {
          "Name": {
            "displayValue": null,
            "value": "Sean Forbes"
          },
          "Email": {
            "displayValue": null,
            "value": "sean@edge.com"
          }
        },
        "id": "0031a00000527vwAAA",
        "lastModifiedById": "0051a000000GqXfAAK",
        "lastModifiedDate": "2015-06-17T22:17:58.000Z",
        "recordTypeId": "012000000000000AAA",
        "recordTypeInfo": null,
        "systemModstamp": "2015-06-17T22:17:58.000Z"
      }
    },
    {
      "statusCode": 400,
      "result": [
        {
          "errorCode": "UNKNOWN_EXCEPTION",
          "message": "Record ID is malformed: 0031a00000527vxAAb"
        }
      ]
    }
  ]
}
```

To display errors, you can use toasts provided by the `lightning/platformShowToastEvent` module with a Promise that includes `then()` and `catch()` blocks.

```javascript
import { LightningElement, api, wire } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { getRecords } from "lightning/uiRecordApi";

const FIELDS = ["Contact.Name", "Contact.Phone"];

export default class LoadContact extends LightningElement {
  @api recordId;
  contacts;
  name;
  phone;
  @wire(getRecords, {
    records: [
      {
        recordIds: ["005XXXXXXXXXXXXXXX", "005XXXXXXXXXXXXXXX"],
        fields: FIELDS,
      },
    ],
  })
  wiredRecord({ error, data }) {
    if (error) {
      let message = "Unknown error";
      if (Array.isArray(error.body)) {
        message = error.body.map((e) => e.message).join(", ");
      } else if (typeof error.body.message === "string") {
        message = error.body.message;
      }
      this.dispatchEvent(
        new ShowToastEvent({
          title: "Error loading contacts",
          message,
          variant: "error",
        }),
      );
    } else if (data) {
      this.contacts = data;
      this.name = this.contacts.results[1].result.fields.Name.value;
      this.phone = this.contacts.results[1].result.fields.Phone.value;
    }
  }
}
```
