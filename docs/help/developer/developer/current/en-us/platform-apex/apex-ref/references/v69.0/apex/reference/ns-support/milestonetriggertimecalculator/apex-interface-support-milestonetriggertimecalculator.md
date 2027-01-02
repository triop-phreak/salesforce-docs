---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4434e5113267f222d52df2feba2f0e1ab7fd92983c1a423da93144d0cd7cece
title: MilestoneTriggerTimeCalculator Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-support/milestonetriggertimecalculator/apex-interface-support-milestonetriggertimecalculator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-support-milestonetriggertimecalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9ec62df44d2e0433a0a7dcafdb249fab1aede786438e0150fb9046e8f187295
products:
  - Salesforce Platform
---

# MilestoneTriggerTimeCalculator Interface

The `Support.MilestoneTriggerTimeCalculator` interface calculates the time trigger for a milestone.

## Namespace

[Support](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-support.md)

Implement the `Support.MilestoneTriggerTimeCalculator` interface to calculate a dynamic time trigger for a milestone based on the milestone type, the properties of the case, and case-related objects. To implement the `Support.MilestoneTriggerTimeCalculator` interface, you must first declare a class with the `implements` keyword as follows:


```apex
public with sharing class Employee implements Support.MilestoneTriggerTimeCalculator {
```

Next, your class must provide an implementation for the following method:


```apex
public Integer calculateMilestoneTriggerTime(String caseId, String milestoneTypeId)
```

The implemented method must be declared as `global` or `public`.

-   **[MilestoneTriggerTimeCalculator Methods](#milestonetriggertimecalculator-methods)**  

-   **[MilestoneTriggerTimeCalculator Example Implementation](#milestonetriggertimecalculator-example-implementation)**  


## MilestoneTriggerTimeCalculator Methods

The following are instance methods for `MilestoneTriggerTimeCalculator`.

-   **[calculateMilestoneTriggerTime(caseId, milestoneTypeId)](#calculatemilestonetriggertimecaseid-milestonetypeid)**  


    Calculates the milestone trigger time based on the specified case and milestone type and returns the time in minutes.


### calculateMilestoneTriggerTime(caseId, milestoneTypeId)

Calculates the milestone trigger time based on the specified case and milestone type and returns the time in minutes.

#### Syntax

`public Integer calculateMilestoneTriggerTime(String caseId, String milestoneTypeId)`



#### Parameters

-   **_caseId_**:

    Type: String

    ID of the case the milestone is applied to.

-   **_milestoneTypeId_**:

    Type:

    String ID of the milestone type.


#### Return Value

Type:

Integer The calculated trigger time in minutes.

## MilestoneTriggerTimeCalculator Example Implementation

This sample class demonstrates the implementation of the`Support.MilestoneTriggerTimeCalculator` interface. In this sample, the case’s priority and the milestone `m1` determine that the time trigger is 18 minutes.


```apex
global with sharing class myMilestoneTimeCalculator implements Support.MilestoneTriggerTimeCalculator {   
     global Integer calculateMilestoneTriggerTime(String caseId, String milestoneTypeId){
        Case c = [SELECT Priority FROM Case WHERE Id=:caseId WITH USER_MODE];
        MilestoneType mt = [SELECT Name FROM MilestoneType WHERE Id=:milestoneTypeId WITH USER_MODE];
        if (c.Priority != null && c.Priority.equals('High')){
              if (mt.Name != null && mt.Name.equals('m1')) { return 7;}
              else { return 5; }
        }
        else {
            return 18;
        }                
     }
}
```

This test class can be used to test the implementation of `Support.MilestoneTriggerTimeCalculator`.


```apex
@IsTest 
private with sharing class MilestoneTimeCalculatorTest {
    @IsTest
    static void testMilestoneTimeCalculator() {        
      
        // Select an existing milestone type to test with
        MilestoneType[] mtLst = [SELECT Id, Name FROM MilestoneType WITH USER_MODE LIMIT 1];      
        if(mtLst.size() == 0) { return; }
        MilestoneType mt = mtLst[0];
        
        // Create case data.
        // Typically, the milestone type is related to the case, 
        // but for simplicity, the case is created separately for this test.
        Case c = new Case(priority = 'High');
        insert as user c;
        
        myMilestoneTimeCalculator calculator = new myMilestoneTimeCalculator();
        Integer actualTriggerTime = calculator.calculateMilestoneTriggerTime(c.Id, mt.Id);
        
        if(mt.name != null && mt.Name.equals('m1')) {
            Assert.areEqual(7, actualTriggerTime);
        }
        else {
            Assert.areEqual(5, actualTriggerTime);
        }
        
        c.priority = 'Low';
        update as user c;
        actualTriggerTime = calculator.calculateMilestoneTriggerTime(c.Id, mt.Id);
        Assert.areEqual(18, actualTriggerTime);
    }
}
```

