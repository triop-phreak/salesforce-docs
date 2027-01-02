---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d14d35a652b9bc69bffa0b6e9e476e5ad67ed42b42574400426066b6c7e1123c
title: Permission Set Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/permissions/apex-permission-set-group-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-permission-set-group-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49b899e6f842f479643abffe1e0cc13314fe200f488598dfc449cd117757a53c
products:
  - Salesforce Platform
---

# Permission Set Groups

To provide Apex test coverage for permission set groups, write tests using the `calculatePermissionSetGroup()` method in the `System.Test` class.

The [`calculatePermissionSetGroup()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_System_Test_class.htm) method forces an immediate calculation of aggregate permissions for a specified permission set group. As the forced calculation counts against Apex CPU limits, and can require complex data setup, it’s a best practice to minimize the number of times you perform this operation. Recalculating complex permission set groups with a large number of included permission sets or overall enabled permissions can cause Apex test failures because Apex CPU limits are exceeded. Apex CPU limits can also be exceeded if the included permission sets in the permission set group aren’t licensed and the permission set group is assigned to many users.

Set this test to run once in a Test setup method, then reuse the data in subsequent tests.



```apex
@IsTest
public with sharing class PSGTest {
    @IsTest
    static void testPSG() {
        // get the PSG by name (may have been modified in deployment)
        PermissionSetGroup psg = [SELECT Id, Status FROM PermissionSetGroup WHERE DeveloperName='MyPSG' WITH SYSTEM_MODE];

    // force calculation of the PSG if it is not already Updated
    if (psg.Status != 'Updated') {
      Test.calculatePermissionSetGroup(psg.Id);
    }

    // assign PSG to current user (this fails if PSG is Outdated)
    insert as system new PermissionSetAssignment(PermissionSetGroupId = psg.Id, AssigneeId = UserInfo.getUserId());

    // additional tests to validate permissions granted by PSG
  }
}

```

**See Also**

- [Salesforce Help: Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5)
- [_Apex Reference Guide_: Test Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_test.htm)
