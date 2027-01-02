---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 649c0d970b278b7322c557ed765cfa2c689cb520ce5d27b60f94e8d6a6bde3e8
title: Marketing Objects (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-connect-marketing-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-marketing-objects
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602b3daa0041af2cfc5e046822ef442236f074476ebaa2f8def4b83b336291d8
products:
  - Marketing Cloud Next
---
Marketing Objects (Connect API)

# Marketing Objects (Connect API)

Manage marketing object schema metadata in Marketing Cloud Next by using Connect API.

This table lists the marketing object schema use cases that Connect API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create a marketing object schema | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-marketing-objects?meta=createMarketingObject) | /services/data/{apiVersion}/connect/marketing/objects |
| List marketing object schemas | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-marketing-objects?meta=listMarketingObjects) | /services/data/{apiVersion}/connect/marketing/objects |
| Get a marketing object schema | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-marketing-objects?meta=getMarketingObject) | /services/data/{apiVersion}/connect/marketing/objects/{name} |
| Delete a marketing object schema | [DELETE](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-connect-marketing-objects?meta=deleteMarketingObjectSchema) | /services/data/{apiVersion}/connect/marketing/objects/{name} |

**Version:** 68.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Tags

### Marketing Objects

Operations for managing marketing object schema metadata.

## Operations

### GET List marketing object schemas.

`GET /services/data/{apiVersion}/connect/marketing/objects`

Operation ID: `listMarketingObjects`. Tags: Marketing Objects.

List the marketing object schemas for your account. The response includes summary fields. To retrieve a list of marketing objects, you must have the View All Marketing Object Records permission.

#### Parameters

*   `apiVersion` (path, string, required) The Salesforce API version.
*   `pageSize` (query, integer) The number of items to return in each page of results.  
    Default: `250`. Minimum: 1. Maximum: 250.

#### Responses

*   **200** A page of marketing object summary rows.
    
    Media type: `application/json`. Schema: `ListMarketingObjectsResponse`.
    
    _Example: Marketing Objects Retrieved_
    
    ```
    {
      "results": [
        {
          "name": "OrderLine__mo",
          "label": "Order Line",
          "status": "ready",
          "lastModified": "2026-08-29T12:30:00Z"
        },
        {
          "name": "Shipment__mo",
          "label": "Shipment",
          "status": "pending_creation",
          "lastModified": "2026-08-29T12:31:00Z"
        }
      ],
      "nextPageUrl": null
    }
    ```
    
*   **400** A query parameter contains an invalid value.
    
    Media type: `application/json`. Schema: `ErrorListFields`.
    
    _Example: Invalid Field_ A query parameter contains an invalid value.
    
    ```
    [
      {
        "errorCode": "INVALID_FIELD",
        "message": "PageSize must be an integer between 1 and 250.",
        "fields": [
          "pageSize"
        ]
      }
    ]
    ```
    
*   **403** You don't have the permissions required to access the marketing object.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Insufficient Access_
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS",
        "message": "You don't have sufficient permissions to access this resource."
      }
    ]
    ```
    

### POST Create a marketing object schema.

`POST /services/data/{apiVersion}/connect/marketing/objects`

Operation ID: `createMarketingObject`. Tags: Marketing Objects.

Create a schema for a marketing object asynchronously. To create a marketing object schema, you must have the Manage Marketing Objects permission.

#### Parameters

*   `apiVersion` (path, string, required) The Salesforce API version.

#### Request body (required)

An object that contains information about the marketing object to create.

Media type: `application/json`. Schema: `CreateMarketingObjectRequest`.

_Example: createOrderLine_ Create a marketing object schema.

```
{
  "name": "OrderLine__mo",
  "label": "Order Line",
  "fields": [
    {
      "name": "Quantity__c",
      "label": "Quantity",
      "type": "Number",
      "required": true,
      "precision": 18,
      "scale": 0
    },
    {
      "name": "ProductName__c",
      "label": "Product Name",
      "type": "Text",
      "required": false,
      "length": 255
    }
  ],
  "primaryKey": {
    "fields": [
      {
        "fieldName": "Quantity__c"
      }
    ]
  }
}
```

#### Responses

*   **202** Indicates that the API accepted the request to create the marketing object asynchronously.
    
    Media type: `application/json`. Schema: `CreateMarketingObjectResponse`.
    
    _Example: Request Accepted_
    
    ```
    {
      "name": "OrderLine__mo",
      "label": "Order Line",
      "status": "pending_creation",
      "createdDate": "2026-08-29T12:00:00Z"
    }
    ```
    
*   **400** A validation error occurred, or the request specifies a duplicate value.
    
    Media type: `application/json`. Schema: `ErrorListFields`.
    
    _Example: Duplicate Object Name_ The marketing object name specified in the request is the same as the name of an existing marketing object.
    
    ```
    [
      {
        "errorCode": "DUPLICATE_VALUE",
        "message": "An object with name 'OrderLine__mo' already exists.",
        "fields": [
          "fields"
        ]
      }
    ]
    ```
    
    _Example: Duplicate Field Name_ The marketing object schema specifies the same field name more than one time.
    
    ```
    [
      {
        "errorCode": "DUPLICATE_VALUE",
        "message": "Field name 'Amount__c' is declared more than once. Field names must be unique.",
        "fields": [
          "fields"
        ]
      }
    ]
    ```
    
    _Example: Required Field Missing_ A required field wasn't present in the request.
    
    ```
    [
      {
        "errorCode": "REQUIRED_FIELD_MISSING",
        "message": "A required field is missing: primaryKey.",
        "fields": [
          "primaryKey"
        ]
      }
    ]
    ```
    
    _Example: Invalid Type_ The request specifies an unknown or unsupported field type.
    
    ```
    [
      {
        "errorCode": "INVALID_TYPE",
        "message": "Unsupported field type 'Money'.",
        "fields": [
          "fields"
        ]
      }
    ]
    ```
    
    _Example: Invalid Field_ The name suffix is incorrect or missing, or a primary key reference isn't present.
    
    ```
    [
      {
        "errorCode": "INVALID_FIELD",
        "message": "primaryKey references 'Missing__c', which is not defined in fields.",
        "fields": [
          "primaryKey"
        ]
      }
    ]
    ```
    
    _Example: String Too Long_ A value in the request exceeds its length limit. A text field can contain up to 4,000 characters, a primary key text field can contain up to 255 characters, and a name or label can contain up to 40 characters.
    
    ```
    [
      {
        "errorCode": "STRING_TOO_LONG",
        "message": "Text length 5000 exceeds the maximum of 4000.",
        "fields": [
          "fields"
        ]
      }
    ]
    ```
    
    _Example: Limit Exceeded_ The request contains a structural issue, such as an invalid number of primary keys.
    
    ```
    [
      {
        "errorCode": "LIMIT_EXCEEDED",
        "message": "You can select up to 5 fields as primary keys. Your request specifies 6 primary keys.",
        "fields": [
          "primaryKey"
        ]
      }
    ]
    ```
    
    _Example: Field Integrity Exception_ The request contains an invalid field-value configuration, such as when the scale value for a number exceeds its precision.
    
    ```
    [
      {
        "errorCode": "FIELD_INTEGRITY_EXCEPTION",
        "message": "The scale for field 'Amt__c' can't be greater than or equal to its precision.",
        "fields": [
          "Amt__c"
        ]
      }
    ]
    ```
    
*   **403** You don't have the permissions required to access the marketing object.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Insufficient Access_
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS",
        "message": "You don't have sufficient permissions to access this resource."
      }
    ]
    ```
    

### GET Retrieve the full schema for a marketing object.

`GET /services/data/{apiVersion}/connect/marketing/objects/{name}`

Operation ID: `getMarketingObject`. Tags: Marketing Objects.

Retrieve the full schema for a specific marketing object, including its identity, fields, and primary key. Also, use this method to check the status of an asynchronous creation or deletion request. To retrieve the schema for a marketing object, you must have the View All Marketing Object Records permission.

#### Parameters

*   `apiVersion` (path, string, required) The Salesforce API version.
*   `name` (path, string, required) The marketing object name, including the object type suffix (`__mo`).

#### Responses

*   **200** The full schema of a marketing object, including its status.
    
    Media type: `application/json`. Schema: `MarketingObjectResponse`.
    
    _Example: Marketing Object Retrieved_
    
    ```
    {
      "name": "OrderLine__mo",
      "label": "Order Line",
      "description": "Line items associated with an order.",
      "status": "ready",
      "createdDate": "2026-08-29T12:00:00Z",
      "lastModified": "2026-08-29T12:30:00Z",
      "fields": [
        {
          "name": "Quantity__c",
          "label": "Quantity",
          "type": "Number",
          "required": true,
          "precision": 18,
          "scale": 0
        },
        {
          "name": "ProductName__c",
          "label": "Product Name",
          "type": "Text",
          "required": false,
          "length": 255,
          "isIndexable": true,
          "isFilterable": true
        }
      ],
      "primaryKey": {
        "fields": [
          {
            "fieldName": "Quantity__c"
          }
        ]
      }
    }
    ```
    
*   **400** The `name` value isn't included in the path.
    
    Media type: `application/json`. Schema: `ErrorListFields`.
    
    _Example: Required Field Missing_
    
    ```
    [
      {
        "errorCode": "REQUIRED_FIELD_MISSING",
        "message": "The object name is required.",
        "fields": [
          "name"
        ]
      }
    ]
    ```
    
*   **403** You don't have the permissions required to access the marketing object.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Insufficient Access_
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS",
        "message": "You don't have sufficient permissions to access this resource."
      }
    ]
    ```
    
*   **404** No object exists with the specified name.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Not Found_
    
    ```
    [
      {
        "errorCode": "NOT_FOUND",
        "message": "Object 'OrderLine__mo' not found."
      }
    ]
    ```
    

### DELETE Delete a marketing object schema.

`DELETE /services/data/{apiVersion}/connect/marketing/objects/{name}`

Operation ID: `deleteMarketingObject`. Tags: Marketing Objects.

Delete a marketing object schema asynchronously. This operation is destructive and can't be undone. To delete a marketing object schema, you must have the Manage Marketing Objects permission.

#### Parameters

*   `apiVersion` (path, string, required) The Salesforce API version.
*   `name` (path, string, required) The marketing object name, including the object type suffix (`__mo`).

#### Responses

*   **202** The API accepted the request to delete a marketing object. To find the status of the deletion request, issue a GET request on the marketing object. When the marketing object is deleted, the GET request returns an HTTP 404 response.
    
    Media type: `application/json`. Schema: `DeleteMarketingObjectResponse`.
    
    _Example: Delete Request Accepted_
    
    ```
    {
      "name": "OrderLine__mo",
      "status": "pending_deletion"
    }
    ```
    
*   **400** The `name` value isn't included in the path.
    
    Media type: `application/json`. Schema: `ErrorListFields`.
    
    _Example: Required Field Missing_
    
    ```
    [
      {
        "errorCode": "REQUIRED_FIELD_MISSING",
        "message": "The object name is required.",
        "fields": [
          "name"
        ]
      }
    ]
    ```
    
*   **403** You don't have the permissions required to access the marketing object.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Insufficient Access_
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS",
        "message": "You don't have sufficient permissions to access this resource."
      }
    ]
    ```
    
*   **404** No object exists with the specified name.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Not Found_
    
    ```
    [
      {
        "errorCode": "NOT_FOUND",
        "message": "Object 'OrderLine__mo' not found."
      }
    ]
    ```
    
*   **409** The object can't be deleted because it's currently being modified.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Conflict_
    
    ```
    [
      {
        "errorCode": "CONFLICT",
        "message": "Object 'OrderLine__mo' has a schema operation in progress; retry after it completes."
      }
    ]
    ```
    

## Schemas

### ListMarketingObjectsResponse

A list of marketing object summaries.

*   `results` (_array of MarketingObjectSummary_, required) A list of marketing object summaries.
*   `nextPageUrl` (_string_, required, nullable) The URL of the next page of results. If the value is `null`, there aren't any more pages of results.

### ErrorListFields

Error responses are JSON arrays of error objects, not individual error objects.

Array of `ErrorFields`.

### ErrorList

Error responses are JSON arrays of error objects, not individual error objects.

Array of `Error`.

### CreateMarketingObjectRequest

Input for creating a marketing object schema.

*   `name` (_string_, required) The full name of the marketing object, including the object type suffix (`__mo`). You can't change this value after creating the marketing object.  
    Maximum length: 40.
*   `label` (_string_, required) A user-specified label for the marketing object.  
    Maximum length: 40.
*   `description` (_string_) A description of the marketing object.
*   `fields` (_array of Field_, required) An array of field definitions for the marketing object. Field names must be unique.  
    Minimum items: 1.
*   `primaryKey` (_PrimaryKey_, required) A primary key definition. Include up to 5 field references.

### CreateMarketingObjectResponse

Indicates that the API accepted a request to create a marketing object schema asynchronously.

*   `name` (_string_, required) The full name of the marketing object, including the object type suffix (`__mo`).
*   `label` (_string_, required) A display label for the marketing object.
*   `status` (_string_, required) The status of the schema.  
    Allowed values: `pending_creation`, `pending_deletion`, `processing`, `processing_maintenance`, `ready`, `failed`.
*   `createdDate` (_string (date-time)_, required) The date and time when the response was created in ISO 8601 format.

### MarketingObjectResponse

The full schema metadata for a single marketing object.

*   `name` (_string_, required) The full name of the marketing object, including the object type suffix (`__mo`).
*   `label` (_string_, required) A display label for the marketing object.
*   `description` (_string_) A description of the marketing object.
*   `status` (_string_, required) The status of the marketing object schema.  
    Allowed values: `pending_creation`, `pending_deletion`, `processing`, `processing_maintenance`, `ready`, `failed`.
*   `createdDate` (_string (date-time)_, required) The date and time when the marketing object was created in ISO 8601 format.
*   `lastModified` (_string (date-time)_, required) The date and time when the marketing object was last modified in ISO 8601 format.
*   `fields` (_array of MarketingObjectField_, required) Field definitions for the marketing object.
*   `primaryKey` (_MarketingObjectPrimaryKey_) The object's primary key.

### DeleteMarketingObjectResponse

Indicates that the API accepted a request to delete a marketing object schema asynchronously.

*   `name` (_string_, required) The full name of the marketing object, including the object type suffix (`__mo`).
*   `status` (_string_, required) The lifecycle status of the marketing object schema. For deletion requests, this value is `pending_deletion`.  
    Allowed values: `pending_creation`, `pending_deletion`, `processing`, `processing_maintenance`, `ready`, `failed`.

### MarketingObjectSummary

A row in a list of marketing object summaries.

*   `name` (_string_, required) The full name of the marketing object, including the object type suffix (`__mo`).
*   `label` (_string_, required) A display label for the marketing object.
*   `status` (_string_, required) The status of the marketing object schema.  
    Allowed values: `pending_creation`, `pending_deletion`, `processing`, `processing_maintenance`, `ready`, `failed`.
*   `lastModified` (_string (date-time)_, required) The date and time when the marketing object was last modified in ISO 8601 format.

### ErrorFields

*   `errorCode` (_string_) The error code.
*   `message` (_string_) A description of the error.
*   `fields` (_array of any_) An array of field names.

### Error

*   `errorCode` (_string_) The error code.
*   `message` (_string_) A description of the error.
*   `fields` (_array of string_) An array of field names.

### Field

A field definition for a create request.

Discriminator: `type` selects the concrete type. Mapping: `Boolean` → `BooleanField`, `Number` → `NumberField`, `Text` → `TextField`, `Date` → `DateField`, `DateTime` → `DateTimeField`.

*   `name` (_string_, required) The name of the field. The name must end with `__c`. You can't change this value after the marketing object is created.  
    Maximum length: 40. Pattern: ^\[A-Za-z\]\[A-Za-z0-9\_\]\*\_\_c$.
*   `label` (_string_, required) A user-specified text label for the field.  
    Maximum length: 40.
*   `type` (_string_, required) The data type of the field.  
    Allowed values: `Boolean`, `Number`, `Text`, `Date`, `DateTime`.
*   `required` (_boolean_) Indicates whether the field is required. The value of this property must be `true` for any field referenced by `primaryKey.fields`.  
    Default: `false`.
*   `defaultValue` (_string | string (date) | string (date-time) | number | boolean_) The default value for a required field. The data type of the provided value must match the data type of the field.
    
    One of: `string`, `string (date)`, `string (date-time)`, `number`, `boolean`.
    
    *   _string_
        
        Text
        
        Type: `string`.
        
    *   _string (date)_
        
        Date
        
        Type: `string (date)`.
        
    *   _string (date-time)_
        
        DateTime
        
        Type: `string (date-time)`.
        
    *   _number_
        
        Number
        
        Type: `number`.
        
    *   _boolean_
        
        Boolean
        
        Type: `boolean`.
        

### PrimaryKey

A list of 1–5 primary key fields. The order of keys corresponds with the array order. A text key field can contain up to 255 characters. Every field referenced in this object must be present in `fields` and must be required.

*   `fields` (_array of PrimaryKeyFieldRef_, required) Ordered key fields.  
    Minimum items: 1. Maximum items: 5.

### MarketingObjectField

A field definition.

Discriminator: `type` selects the concrete type. Mapping: `Boolean` → `MarketingObjectBooleanField`, `Number` → `MarketingObjectNumberField`, `Text` → `MarketingObjectTextField`, `Date` → `MarketingObjectDateField`, `DateTime` → `MarketingObjectDateTimeField`.

*   `name` (_string_, required) The full name of the field, including the field type suffix (`__c`).
*   `label` (_string_, required) The display label for the field.
*   `type` (_string_, required) The data type of the field.  
    Allowed values: `Boolean`, `Number`, `Text`, `Date`, `DateTime`.
*   `required` (_boolean_) Indicates whether the field is required.  
    Default: `false`.
*   `defaultValue` (_string | string (date) | string (date-time) | number | boolean_, nullable) The default value for a required field. The data type of the provided value must match the data type of the field.
    
    One of: `string`, `string (date)`, `string (date-time)`, `number`, `boolean`.
    
    *   _string_
        
        Text
        
        Type: `string`.
        
    *   _string (date)_
        
        Date
        
        Type: `string (date)`.
        
    *   _string (date-time)_
        
        DateTime
        
        Type: `string (date-time)`.
        
    *   _number_
        
        Number
        
        Type: `number`.
        
    *   _boolean_
        
        Boolean
        
        Type: `boolean`.
        

### MarketingObjectPrimaryKey

The object's primary key as an ordered list of field references. The key order corresponds with the order of objects in the array.

*   `fields` (_array of MarketingObjectPrimaryKeyField_) Ordered key fields.

### PrimaryKeyFieldRef

The name of a primary key field.

*   `fieldName` (_string_, required) The name of a field declared in the `fields` object.  
    Pattern: ^\[A-Za-z\]\[A-Za-z0-9\_\]\*\_\_c$.

### MarketingObjectPrimaryKeyField

A reference to a primary key field.

*   `fieldName` (_string_) The name of a primary key field.

### BooleanField

A boolean field in a create request.

Includes all fields of `Field`.

### NumberField

A number field in a create message.

Includes all fields of `Field`.

*   `precision` (_integer_) The maximum number of significant digits. The default value is 18.  
    Default: `18`. Minimum: 1. Maximum: 18.
*   `scale` (_integer_) The number of digits that can be included after the decimal point. The value of this property must be less than or equal to the number specified in the value of the `precision` property. Defaults to 0 when omitted.  
    Default: `0`. Minimum: 0. Maximum: 17.

### TextField

A text field in a create.

Includes all fields of `Field`.

*   `length` (_integer_, required) The maximum length of a text field. There isn't a default value. Specify a minimum value of `1` and a maximum value of `4000`. Text fields in a primary key can contain up to 255 characters.  
    Minimum: 1. Maximum: 4000.

### DateField

A date field without a time value in the format `yyyy-MM-dd`.

Includes all fields of `Field`.

### DateTimeField

A datetime field in the format `yyyy-MM-ddTHH:mm:ssZ`.

Includes all fields of `Field`.

### MarketingObjectBooleanField

A boolean field.

Includes all fields of `MarketingObjectField`.

### MarketingObjectNumberField

A number field.

Includes all fields of `MarketingObjectField`.

*   `precision` (_integer_) The number of significant digits.
*   `scale` (_integer_) The number of digits after the decimal point.

### MarketingObjectTextField

A text field on read.

Includes all fields of `MarketingObjectField`.

*   `length` (_integer_) The maximum length of the text field.
*   `isIndexable` (_boolean_) Indicates whether the field is indexable.
*   `isFilterable` (_boolean_) Indicates whether the field can be used as a filter.

### MarketingObjectDateField

A date field.

Includes all fields of `MarketingObjectField`.

### MarketingObjectDateTimeField

A datetime field.

Includes all fields of `MarketingObjectField`.