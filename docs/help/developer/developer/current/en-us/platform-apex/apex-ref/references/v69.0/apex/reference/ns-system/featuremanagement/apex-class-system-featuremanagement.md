---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a3c79da0048553d2cb433484759d1becc613cc7f3b1510f7885dd5df959a753
title: FeatureManagement Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/featuremanagement/apex-class-system-featuremanagement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-featuremanagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8613a7fe69d8830880de8c1b6f171e087469e86b1b7c8443116346f67b510b99
products:
  - Salesforce Platform
---

# FeatureManagement Class

Use the methods in the `System.FeatureManagement` class to check and modify the values of feature parameters, and to show or hide custom objects and custom permissions in your subscribers’ orgs.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For information about feature parameters, see [Manage Features in Second Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_fma_manage_features.htm) in the *Second-Generation Managed Packaging Developer Guide*, or [Manage Features in First-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/fma_manage_features.htm) in the *First-Generation Managed Packaging Developer Guide*.

The set methods (setPackageBooleanValue, setPackageDateValue, setPackageIntegerValue) use DML operations on setup sObjects. To learn more about mixing operations in a test, see [Mixed DML Operations in Test Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dml-non-mix-sobjects-test-methods.html).

-   **[FeatureManagement Methods](#featuremanagement-methods)**  


## FeatureManagement Methods

The following are methods for `FeatureManagement`.

-   **[changeProtection(apiName, typeApiName, protection)](#changeprotectionapiname-typeapiname-protection)**  


    Hides or reveals custom permissions, or reveals custom objects, in your subscriber’s org.

-   **[checkPackageBooleanValue(apiName)](#checkpackagebooleanvalueapiname)**  


    Checks the `value__c` value of the `FeatureParameterBoolean__c` record for a feature parameter in your subscriber’s org. You set the record’s value using `setPackageBooleanValue(apiName, value)`.

-   **[checkPackageDateValue(apiName)](#checkpackagedatevalueapiname)**  


    Checks the `value__c` value of the `FeatureParameterDate__c` record for a feature parameter in your subscriber’s org. You can set the record’s value using `setPackageDateValue(apiName, value)`.

-   **[checkPackageIntegerValue(apiName)](#checkpackageintegervalueapiname)**  


    Checks the `value__c` value of the `FeatureParameterInteger__c` record for a feature parameter in your subscriber’s org. You can set the record’s value using `setPackageIntegerValue(apiName, value)`.

-   **[checkPermission(apiName)](#checkpermissionapiname)**  


    Checks whether a custom permission is enabled.

-   **[setPackageBooleanValue(apiName, value)](#setpackagebooleanvalueapiname-value)**  


    Sets the `value__c` value of the `FeatureParameterBoolean__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageBooleanValue(apiName)`.

-   **[setPackageDateValue(apiName, value)](#setpackagedatevalueapiname-value)**  


    Sets the `value__c` value of the `FeatureParameterDate__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageDateValue(apiName)`.

-   **[setPackageIntegerValue(apiName, value)](#setpackageintegervalueapiname-value)**  


    Sets the `value__c` value of the `FeatureParameterInteger__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageIntegerValue(apiName)`.


### changeProtection(apiName, typeApiName, protection)

Hides or reveals custom permissions, or reveals custom objects, in your subscriber’s org.

#### Signature

`public static void changeProtection(String apiName, String typeApiName, String protection)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The API name of the custom object or custom permission to show or hide—for example, `'MyCustomObject__c'` or `'MyCustomPermission'`.
-   **_typeApiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The API name of the type that you want to show or hide: `'CustomObject'` or `'CustomPermission'`.
-   **_protection_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    To show a custom object or custom permission, `'Unprotected'`.

    To hide a custom permission, `'Protected'`.


#### Return Value

Type: void

#### Usage

**warning:** For custom permissions, you can toggle the protected value indefinitely. However, after you’ve released unprotected objects to subscribers, you can’t set visibility to `Protected`. Be sure to protect any custom objects that you want to hide before you release the first package version that contains them.

To hide custom permissions in released packages:


```apex
FeatureManagement.changeProtection('YourCustomPermissionName', 'CustomPermission',
    'Protected');
```

To unhide custom permissions and custom objects in released packages:


```apex
FeatureManagement.changeProtection('YourCustomPermissionName', 'CustomPermission',
    'Unprotected');
```


```apex
FeatureManagement.changeProtection('YourCustomObjectName__c', 'CustomObject',
    'Unprotected');
```

### checkPackageBooleanValue(apiName)

Checks the `value__c` value of the `FeatureParameterBoolean__c` record for a feature parameter in your subscriber’s org. You set the record’s value using `setPackageBooleanValue(apiName, value)`.

#### Signature

`public static Boolean checkPackageBooleanValue(String apiName)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to check—for example, `'SpecialAccessAvailable'`.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

The value that’s currently assigned to the `value__c` field on the `FeatureParameterBoolean__c` record that associates the feature parameter with its related license.

### checkPackageDateValue(apiName)

Checks the `value__c` value of the `FeatureParameterDate__c` record for a feature parameter in your subscriber’s org. You can set the record’s value using `setPackageDateValue(apiName, value)`.

#### Signature

`public static Date checkPackageDateValue(String apiName)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to check—for example, `'TrialExpirationDate'`.

#### Return Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/references/date/apex-methods-system-date.md#date-class)

The value that’s currently assigned to the `value__c` field on the `FeatureParameterDate__c` record that associates the feature parameter with its related license.

### checkPackageIntegerValue(apiName)

Checks the `value__c` value of the `FeatureParameterInteger__c` record for a feature parameter in your subscriber’s org. You can set the record’s value using `setPackageIntegerValue(apiName, value)`.

#### Signature

`public static Integer checkPackageIntegerValue(String apiName)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to check—for example, `'NumberOfLicenses'`.

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

The value that’s currently assigned to the `value__c` field on the `FeatureParameterInteger__c` record that associates the feature parameter with its related license.

### checkPermission(apiName)

Checks whether a custom permission is enabled.

#### Signature

`public static Boolean checkPermission(String apiName)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The API name of the custom permission to check the value of—for example, `'MyCustomPermission'`.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Shows whether the permission is enabled (`true`) or disabled (`false`).

### setPackageBooleanValue(apiName, value)

Sets the `value__c` value of the `FeatureParameterBoolean__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageBooleanValue(apiName)`.

#### Signature

`public static void setPackageBooleanValue(String apiName, Boolean value)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to set—for example, `'SpecialAccessAvailable'`.
-   **_value_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) The value to assign to the `value__c` field on the `FeatureParameterBoolean__c` record that associates the feature parameter with its related license.

#### Return Value

Type: void

### setPackageDateValue(apiName, value)

Sets the `value__c` value of the `FeatureParameterDate__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageDateValue(apiName)`.

#### Signature

`public static void setPackageDateValue(String apiName, Date value)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to set—for example, `'TrialExpirationDate'`.
-   **_value_**: Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/references/date/apex-methods-system-date.md#date-class) The value to assign to the `value__c` field on the `FeatureParameterDate__c` record that associates the feature parameter with its related license.

#### Return Value

Type: void

### setPackageIntegerValue(apiName, value)

Sets the `value__c` value of the `FeatureParameterInteger__c` record for a subscriber-to-LMO feature parameter in your subscriber’s org. You can check the record’s value using `checkPackageIntegerValue(apiName)`.

#### Signature

`public static void setPackageIntegerValue(String apiName, Integer value)`



#### Parameters

-   **_apiName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The `fullName__c` value of the feature parameter whose value you want to set—for example, `'NumberOfLicenses'`.
-   **_value_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class) The value to assign to the `value__c` field on the `FeatureParameterInteger__c` record that associates the feature parameter with its related license.

#### Return Value

Type: void

