---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3f09f60660a3271cd135ba2dc3b7f9f2c29b31d813f37299f320eb9166b3a7c
title: SObjectField Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-sobjectfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63ede2f001acdbcbf4b9e004dcb10d4c90d3c053b772354d727105f8fb7ac61e
products:
  - Salesforce Platform
---

# SObjectField Class

A `Schema.sObjectField` object is returned from the field describe result using the `getController` and `getSObjectField` methods.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Example


```apex
Schema.DescribeFieldResult F = Account.Industry.getDescribe();
Schema.sObjectField T = F.getSObjectField();
```

## sObjectField Methods

The following are instance methods for `sObjectField`.

-   **[getDescribe()](#getdescribe)**  


    Returns the describe field result for this field.

-   **[getDescribe(options)](#getdescribeoptions)**  


    Returns the describe field result for this field. This method also provides an option to get all the describe field results for an object.


### getDescribe()

Returns the describe field result for this field.

#### Signature

`public Schema.DescribeFieldResult getDescribe()`



#### Return Value

Type: [Schema.DescribeFieldResult](https://developer.salesforce.com/docs/platform/apex-ref/references/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class)

### getDescribe(options)

Returns the describe field result for this field. This method also provides an option to get all the describe field results for an object.

#### Signature

`public Schema.DescribeFieldResult getDescribe(Object options)`



#### Parameters

-   **_options_**:

    Type:

    Object Use this parameter to pass `FieldDescribeOptions.FULL_DESCRIBE` when a subset of system objects could have different results for picklist values based on the context they're invoked in. This parameter computes all aspects of describe field results.

    For example, `AIConversationContext.PersonType` field is a picklist that contains a list of accessible object types.


#### Return Value

Type: [Schema.DescribeFieldResult](https://developer.salesforce.com/docs/platform/apex-ref/references/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class)

