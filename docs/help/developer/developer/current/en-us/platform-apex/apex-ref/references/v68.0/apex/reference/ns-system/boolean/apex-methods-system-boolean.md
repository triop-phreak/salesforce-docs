---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a20c380a3ce2f42214e8d538c9f656127d2109afdd97c18a602b70dc806850
title: Boolean Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/boolean/apex-methods-system-boolean.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-boolean.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77bc3ae614c3365c2daedd81c9c3342a9fd754b681b82657ed1ddaee8c496a3d
products:
  - Salesforce Platform
---

# Boolean Class

Contains methods for the Boolean primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Boolean Methods

The following are methods for `Boolean`. All methods are static.

-   **[valueOf(stringToBoolean)](#valueofstringtoboolean)**  


    Converts the specified string to a Boolean value and returns `true` if the specified string value is `true`. Otherwise, returns `false`.

-   **[valueOf(fieldValue)](#valueoffieldvalue)**  


    Converts the specified object to a Boolean value. Use this method to convert a history tracking field value or an object that represents a Boolean value.


### valueOf(stringToBoolean)

Converts the specified string to a Boolean value and returns `true` if the specified string value is `true`. Otherwise, returns `false`.

#### Signature

`public static Boolean valueOf(String stringToBoolean)`



#### Parameters

-   **_stringToBoolean_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Boolean](#boolean-class)

#### Usage

If the specified argument is null, this method throws an exception.

#### Example


```apex
Boolean b = Boolean.valueOf('true');
Assert.isTrue(b);
```

### valueOf(fieldValue)

Converts the specified object to a Boolean value. Use this method to convert a history tracking field value or an object that represents a Boolean value.

#### Signature

`public static Boolean valueOf(Object fieldValue)`



#### Parameters

-   **_fieldValue_**: Type: Object

#### Return Value

Type: [Boolean](#boolean-class)

#### Usage

Use this method with the `OldValue` or `NewValue` fields of history sObjects, such as `AccountHistory`, when the field type corresponds to a Boolean type, like a checkbox field.

#### Example


```apex
List<AccountHistory> ahlist = 
     [SELECT Field,OldValue,NewValue FROM AccountHistory WITH USER_MODE];
for(AccountHistory ah : ahlist) {
   System.debug('Field: ' + ah.Field);
   if (ah.field == 'IsPlatinum__c') {
      Boolean oldValue = Boolean.valueOf(ah.OldValue);
      Boolean newValue = Boolean.valueOf(ah.NewValue);
   }
}

```

