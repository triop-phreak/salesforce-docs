---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10acdb74daf917e1514e570a35a575d9fb274f2c8f2c77b61e9acbd6cdb640e5
title: Security Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/security/apex-class-system-security.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6a95dec7c3281c133a9c68155e2ace231b519a6baa5859b3f8f168347d1cebd
products:
  - Salesforce Platform
---



# Security Class

Contains methods to securely implement Apex applications.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

In the context of the current user’s create, read, update, or upsert access permission, use the Security class methods to:

-   Strip fields that aren’t visible from query and subquery results
-   Remove inaccessible fields before a DML operation without causing an exception
-   Sanitize SObjects that have been deserialized from an untrusted source

-   **[Security Methods](#security-methods)**  


## Security Methods

The following are methods for `Security`.

-   **[stripInaccessible(accessCheckType, sourceRecords, enforceRootObjectCRUD)](#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud)**  


    Creates a list of sObjects from the source records, which are stripped of fields that fail the field-level security checks for the current user. The method also provides an option to enforce an object-level access check.

-   **[stripInaccessible(accessCheckType, sourceRecords)](#stripinaccessibleaccesschecktype-sourcerecords)**  


    Creates a list of sObjects from the source records, which are stripped of fields that fail the field-level security checks for the current user.

-   **[stripInaccessible(accessCheckType, sourceRecords, enforceRootObjectCRUD, permissionSetId)(Developer Preview)](#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud-permissionsetiddeveloper-preview)**  


    Creates a list of sObjects from the source records, which are stripped of fields that fail field-level and object-level access checks. Apex enforces field-level security (FLS) and object permissions as per the specified permission set, in addition to the running user’s permissions.


### `stripInaccessible(accessCheckType, sourceRecords, enforceRootObjectCRUD)`

Creates a list of sObjects from the source records, which are stripped of fields that fail the field-level security checks for the current user. The method also provides an option to enforce an object-level access check.

#### Signature

`public static System.SObjectAccessDecision stripInaccessible(System.AccessType accessCheckType, List<SObject> sourceRecords, Boolean enforceRootObjectCRUD)`



#### Parameters

-   **_accessCheckType_**: Type: [System.AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) Uses values from the [AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) enum. This parameter determines the type of field-level access check to be performed. To check the current user's field-level access, use the [Schema.DescribeFieldResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class) methods —`isCreatable()`, `isAccessible()`, or `isUpdatable()`.
-   **_sourceRecords_**: Type: [List\<SObject\>](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) A list of sObjects to be checked for fields that aren’t accessible in the context of the current user’s operation.
-   **_enforceRootObjectCRUD_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Indicates whether an object-level access check is performed. If this parameter is set to `true` and the access check fails, the method throws an exception. The default value of this optional parameter is `true`.

#### Return Value

Type: [System.SObjectAccessDecision](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjectaccessdecision/apex-class-system-sobjectaccessdecision.md#sobjectaccessdecision-class)

#### Example

In this example, the user doesn’t have permission to create the `Probability` field of an Opportunity.


```apex
List<Opportunity> opportunities = new List<Opportunity>{
    new Opportunity(Name='Opportunity1'),
    new Opportunity(Name='Opportunity2', Probability=95)
};

// Strip fields that are not creatable
SObjectAccessDecision decision = Security.stripInaccessible(
    AccessType.CREATABLE,
    opportunities);

// Print stripped records
for (SObject strippedOpportunity : decision.getRecords()) {
    System.debug(strippedOpportunity);
}

// Print modified indexes
System.debug(decision.getModifiedIndexes());

// Print removed fields
System.debug(decision.getRemovedFields());

//Lines from output log
//|DEBUG|Opportunity:{Name=Opportunity1}
//|DEBUG|Opportunity:{Name=Opportunity2}
//|DEBUG|{1}
//|DEBUG|{Opportunity={Probability}}

```

### `stripInaccessible(accessCheckType, sourceRecords)`

Creates a list of sObjects from the source records, which are stripped of fields that fail the field-level security checks for the current user.

#### Signature

`public static System.SObjectAccessDecision stripInaccessible(System.AccessType accessCheckType, List<SObject> sourceRecords)`



#### Parameters

-   **_accessCheckType_**: Type: [System.AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) Uses values from the [AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) enum. This parameter determines the type of field-level access check to be performed. To check the current user's field-level access, use the [Schema.DescribeFieldResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class) methods —`isCreatable()`, `isAccessible()`, or `isUpdatable()`.
-   **_sourceRecords_**: Type: [List\<SObject\>](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) A list of sObjects to be checked for fields that aren’t accessible in the context of the current user’s operation.

#### Return Value

Type: [System.SObjectAccessDecision](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjectaccessdecision/apex-class-system-sobjectaccessdecision.md#sobjectaccessdecision-class)

#### Example

In this example, the user doesn’t have permission to read the `ActualCost` field of a Campaign.


```apex
List<Campaign> campaigns = new List<Campaign>{
    new Campaign(Name='Campaign1', BudgetedCost=1000, ActualCost=2000),
    new Campaign(Name='Campaign2', BudgetedCost=4000, ActualCost=1500)
};
insert as system campaigns;
        
// Strip fields that are not readable
SObjectAccessDecision decision = Security.stripInaccessible(
    AccessType.READABLE,
    [SELECT Name, BudgetedCost, ActualCost from Campaign WITH SYSTEM_MODE]);
        
// Print stripped records
for (SObject strippedCampaign : decision.getRecords()) {
    System.debug(strippedCampaign); // Does not display ActualCost
}

// Print modified indexes
System.debug(decision.getModifiedIndexes());

// Print removed fields
System.debug(decision.getRemovedFields());

//Lines from output log
//|DEBUG|Campaign:{Name=Campaign1, BudgetedCost=1000, Id=701xx00000011nhAAA}
//|DEBUG|Campaign:{Name=Campaign2, BudgetedCost=4000, Id=701xx00000011niAAA}
//|DEBUG|{0, 1}
//|DEBUG|{Campaign={ActualCost}}
```

### `stripInaccessible(accessCheckType, sourceRecords, enforceRootObjectCRUD, permissionSetId)(Developer Preview)`

Creates a list of sObjects from the source records, which are stripped of fields that fail field-level and object-level access checks. Apex enforces field-level security (FLS) and object permissions as per the specified permission set, in addition to the running user’s permissions.

#### Signature

**note:** Feature is available as a developer preview. Feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality developed with these commands or tools in a production environment. You can provide feedback and suggestions for the “Permission Sets with User Mode” feature in the [Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000GvrW).


This feature is available in scratch orgs where the `ApexUserModeWithPermset` feature is enabled. If the feature isn’t enabled, Apex code with this feature can be compiled but not executed.

`public static System.SObjectAccessDecision stripInaccessible(System.AccessType accessCheckType, List<SObject> sourceRecords, Boolean enforceRootObjectCRUD, Id permissionSetId)`



#### Parameters

-   **_accessCheckType_**: Type: [System.AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) Uses values from the [AccessType](https://developer.salesforce.com/docs/platform/apex-ref/references/accesstype/apex-enum-system-accesstype.md) enum. This parameter determines the type of field-level access check to be performed. To check the current user's field-level access, use the [Schema.DescribeFieldResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class) methods —`isCreatable()`, `isAccessible()`, or `isUpdatable()`.
-   **_sourceRecords_**: Type: [List\<SObject\>](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) A list of sObjects to be checked for fields that aren’t accessible in the context of the current user’s operation.
-   **_enforceRootObjectCRUD_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Indicates whether an object-level access check is performed. If this parameter is set to `true` and the access check fails, the method throws an exception. The default value of this optional parameter is `true`.
-   **_permissionSetId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) Permissions in the specified permission set are enforced in additon to the running user’s permissions.

#### Return Value

Type: [System.SObjectAccessDecision](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjectaccessdecision/apex-class-system-sobjectaccessdecision.md#sobjectaccessdecision-class)

