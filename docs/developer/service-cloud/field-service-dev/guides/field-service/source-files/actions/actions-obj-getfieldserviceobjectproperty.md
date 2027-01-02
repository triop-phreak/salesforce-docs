---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f28cc6f6a66622c427d7dac9b38c71552c51079a155eeea4acf1412648edadf
title: Get Field Service Object Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/actions/actions-obj-getfieldserviceobjectproperty.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/actions-obj-getfieldserviceobjectproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbd0938beae05a4876c951ce16ea840813ff07310fbe45231acc4c87ed357c4e
products:
  - Field Service
---

# Get Field Service Object Field

Retrieves the value of an object’s field according to the value of another field. Relevant for Field Service objects only. For example, returns the ID of a Scheduling Policy according to a specific policy’s name.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getFieldServiceObjectProperty`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`objectName`|string|Required. The developer name of the Field Service object. For example, SchedulingPolicy.|
|`fieldName`|string|Required. The name of the object’s field used to find the relevant object. For example Name.|
|`fieldValue`|string|Required. The value of the specific field used to find the relevant object. For example, Customer First.|
|`fieldToReturn`|string|Required. The name of the field whose value you want to return. For example, Id.|
|`isCustomObject`|boolean|Required. Indicates whether the object is a custom object (`true`) or a standard object (`false`).|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`fieldServiceStandardVariable`|string|Returns the value of an object’s field as an Apex object, which contains a `textValue`, `integerValue`, or `booleanValue`.|

## Example

Sample request body:

```nolang
{
  "inputs" : [{
    "objectName" : "SchedulingPolicy",
    "fieldName" : "Name",
    "fieldValue" : "Customer First",
    "fieldToReturn" : "Id",
    "isCustomObject" : false
  }]
}
```

Sample response body:

```nolang
{
  "actionName" : "getFieldServiceObjectProperty",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "fieldServiceStandardVariable" : {
      "textValue" : "0Vr000000000001AAA",
      "integerValue" : null,
      "booleanValue" : null
    }
  }
}
```

