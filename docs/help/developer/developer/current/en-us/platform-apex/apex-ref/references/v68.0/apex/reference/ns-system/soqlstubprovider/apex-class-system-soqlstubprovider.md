---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8987141004e83eac7df1036ff7b0017200af8a2e005f8071afae96e7d37f8e6d
title: SoqlStubProvider Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/soqlstubprovider/apex-class-system-soqlstubprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-soqlstubprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04529b6e91f971e6afff86199b6c7fcf381d16d81c8be527498f2502a8979a41
products:
  - Salesforce Platform
---

# SoqlStubProvider Class

Contains a method to create a mock test class for handling SOQL query responses for Data 360 data model objects (DMOs).

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

To create mock test classes, extend the `SoqlStubProvider` class and override the ` handleSoqlQuery()` class method.

**note:** [SOQL `For` Loops](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-soql.html) in Apex aren't supported for SOQL stubs in static or dynamic SOQL queries against DMOs.

See [Mock SOQL Tests for Data 360 Data Model Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/mocksoqltestsfordmos.html) in the *Apex Developer Guide*.

## Example

This example shows a mock test class for the _SkyMilesForBusinessOptInController_ class.


```apex
@IsTest
public with sharing class SkyMilesForBusinessOptInController_Test {

    @IsTest
    public static void mockSoql() {
    
        SoqlStubProvider stub = new UnifiedIndividualSoqlStub();
        Test.createSoqlStub(UnifiedIndividual__dlm.sObjectType, stub);

        Assert.isTrue(Test.isSoqlStubDefined(UnifiedIndividual__dlm.sObjectType));
        
        Test.startTest();
        string companyId = 'SampleCompanyId';
        // Performs SOQL query against Data Model Object
        List<SkyMilesMember> members = SkyMilesForBusinessOptInController.getSkyMilesProfilesFromDataCloud(companyId);
        
        Test.stopTest();
        
        Assert.areEqual(1, members.size());
        
        SkyMilesMember member = members[0];
        
        Assert.areEqual(companyId, member.CompanyId);
        Assert.areEqual(5000, member.SkyMilesBalance);
    }
    
    public with sharing class UnifiedIndividualSoqlStub extends SoqlStubProvider {
        public override List<sObject> handleSoqlQuery(sObjectType sot, string stubbedQuery, Map<string, object> bindVars) {
        
            Assert.areEqual(UnifiedIndividual__dlm.sObjectType, sot);
            
            // Stub assumes that the SOQL query is searching for a single record by company id

            string companyId = 'Default';
            if(bindVars.containsKey('tmpVar1')) {
                companyId = (string)bindVars.get('tmpVar1');
            }
                     
            UnifiedIndividual__dlm dmo = (UnifiedIndividual__dlm)Test.createStubQueryRow(
                sot, 
                new Map<string, object> {
                    'ssot__FirstName__c' => 'Codey',
                    'ssot__LastName__c' => 'Bear',
                    'ssot__Email__c' => 'developer@salesforce.com',
                    'ssot__SkyMilesBalance__c' => 5000,
                    'ssot__MedallionStatus__c' => 'Gold',
                    'ssot__CompanyId__c' => companyId
                  } 
            );           
            return new List<sObject> { dmo };

        }
    }
}
```


```apex
public with sharing class SkyMilesForBusinessOptInController {
    public static List<SkyMilesMember> getSkyMilesProfilesFromDataCloud(String companyId) {
        List<UnifiedIndividual__dlm> unifiedIndividuals = [
          SELECT
            Id,
            ssot__FirstName__c,
            ssot__LastName__c,
            ssot__Email__c,
            ssot__SkyMilesBalance__c,
            ssot__MedallionStatus__c,
            ssot__CompanyId__c
          FROM UnifiedIndividual__dlm
          WHERE ssot__CompanyId__c = :companyId
          WITH USER_MODE];
        List<SkyMilesMember> skyMilesMembers = new List<SkyMilesMember>();
        for (UnifiedIndividual__dlm individual : unifiedIndividuals) {
          skyMilesMembers.add(
            new SkyMilesMember(
              individual.Id,
              individual.ssot__FirstName__c,
              individual.ssot__LastName__c,
              individual.ssot__Email__c,
              individual.ssot__SkyMilesBalance__c,
              individual.ssot__MedallionStatus__c,
              individual.ssot__CompanyId__c
            )
          );
        }
        return skyMilesMembers;
    }
}




```

-   **[SoqlStubProvider Methods](#soqlstubprovider-methods)**  


## SoqlStubProvider Methods

The following are methods for `SoqlStubProvider`.

-   **[handleSoqlQuery(targetType, stubbedQuery, bindMap)](#handlesoqlquerytargettype-stubbedquery-bindmap)**  


    Defines a mocked response for a SOQL query executed against the specified SObject type.


### `handleSoqlQuery(targetType, stubbedQuery, bindMap)`

Defines a mocked response for a SOQL query executed against the specified SObject type.

#### Signature

`public List<SObject> handleSoqlQuery(Schema.SObjectType targetType, String stubbedQuery, Map<String,Object> bindMap)`



#### Parameters

-   **_targetType_**: Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class) The SObject type to be stubbed. This parameter can’t be null.
-   **_stubbedQuery_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The SOQL query whose response is to be stubbed. Bind variables are replaced with placeholders.
-   **_bindMap_**: Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<String,Object\> A map that contains placeholder keys for each bind variable specified in the SOQL query string and its value.

#### Return Value

Type: List\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)>

The list of stubbed SObjects resulting from the SOQL query.

**See Also**  


-   [Test Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/test/apex-methods-system-test.md)
-   [*Apex Developer Guide:* Mock SOQL Tests for Data Cloud Data Model Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/mocksoqltestsfordmos.html)

