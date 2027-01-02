---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3b798b45675415ccefdc6c0ede33e6bb86553b1506dc39b9d38f00f8e21e22d
title: FindDuplicates Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datacloud/findduplicates/apex-class-datacloud-findduplicates.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datacloud-findduplicates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2b7de5e2381faee8ce68a8ec4172bc5d9a9c493bb8cd6665678683c027ff4a0
products:
  - Salesforce Platform
---

# FindDuplicates Class

Performs rule-based searches for duplicate records. The input is an array of sObjects. Each sObject represents a record you want to find duplicates of. The output identifies the detected duplicates for each input sObject based on active duplicate rules for the given object.

## Namespace

[Datacloud](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datacloud.md)

- **[FindDuplicates Methods](#findduplicates-methods)**

## FindDuplicates Methods

The following are methods for `FindDuplicates`.

- **[findDuplicates(sObjects)](#findduplicatessobjects)**


    Identifies duplicates for sObjects provided and returns a list of `FindDuplicatesResult` objects.

### findDuplicates(sObjects)

Identifies duplicates for sObjects provided and returns a list of `FindDuplicatesResult` objects.

#### Usage

Use `FindDuplicates` to apply active duplicate rules associated with an object to records represented by input sObjects.

`FindDuplicates` uses the duplicate rules for the object that has the same type as the input sObjects.

This method doesn’t return custom fields by default. This method identifies duplicate records according to activated standard and custom matching rules. Standard matching rules don’t include custom fields in their matching criteria. You can configure custom matching rules that do include custom fields for matching criteria, and then assign the custom matching rule to a [duplicate rule](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&type=5). However, configuring these rules isn’t a part of the Datacloud API.

To detect duplicates on a number field, use at least 1 decimal place. Otherwise, if you check for duplicates with the `FindDuplicates` method, a matching rule that uses the exact matching method on a number field with 0 decimal places can miss duplicates. This issue occurs because Apex treats the target value as a decimal, such as 654321.0, but the value in existing records is as a whole number, such as 654321.

- **Input**:

  - All sObjects in the input array must be of the same object type, and that type must correspond to an object type that supports duplicate rules.
  - The input array is limited to 50 elements. If you exceed this limit, an exception is thrown with the following message: `Configuration error: The number of records to check is greater than the permitted batch size.`

- **Output**:

  - The output of `FindDuplicates` is an array of objects with the same number of elements as the input array, and in the same order. The output objects encapsulate record IDs for duplicate records. The output objects also contain values from the duplicate records.
  - Each element contains an array of [`DuplicateResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class) objects, which each represent a duplicate rule that `FindDuplicates` applied. Within each `DuplicateResult` object is an array of [`MatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/matchresult/apex-class-datacloud-matchresult.md#matchresult-class) objects, which each represent a matching rule that the duplicate rule applied. If `FindDuplicates` doesn’t find any duplicates for that matching rule, then the [`MatchResult.getMatchRecords()`](https://developer.salesforce.com/docs/platform/apex-ref/references/matchresult/apex-class-datacloud-matchresult.md#getmatchrecords) array is empty. Otherwise, the `MatchResult.getMatchRecords()` array contains [`MatchRecord`](https://developer.salesforce.com/docs/platform/apex-ref/references/matchrecord/apex-class-datacloud-matchrecord.md#matchrecord-class) elements, which each represent a duplicate record.
  - If no duplicate rule is active for the object type in the input array, a `System.HandledException` exception is thrown with this message: `No active duplicate rules are defined for the {ObjectName} object type`.

#### Example



```apex
//Create the sObject to check for duplicates.
Account acct = new Account();
acct.Name = 'Test Account 123';
acct.BillingStreet = '123 Test Street';
acct.BillingCity = 'San Francisco';
acct.BillingState = 'CA';
acct.BillingCountry = 'US';

List<Account> acctList = new List<Account>();
acctList.add(acct);

// Call the findDuplicates method, which returns one FindDuplicatesResult for each sObject in the input list.
List<Datacloud.FindDuplicatesResult> results = Datacloud.FindDuplicates.findDuplicates(acctList);

//Get the result for the first record (index 0).
Datacloud.FindDuplicatesResult acctResult = results[0];

// Check that findDuplicates() was successfully executed for this account.
if (!acctResult.isSuccess()) {
  List<Database.Error> errs = acctResult.getErrors();
  for (Database.Error err : errs) {
      System.debug(err.getMessage());
  }
} else {

  Boolean duplicatesFound = false;
  Boolean matchError = false;

  // Iterate through the duplicate rules that were evaluated.
  for (Datacloud.DuplicateResult dupResult : acctResult.getDuplicateResults()) {
    // Iterate through the matching rules that were evaluated for each duplicate rule.
    for (Datacloud.MatchResult matchResult : dupResult.getMatchResults()) {
      // Check that getMatchResults() was successfully executed for this matching rule.
      if (!matchResult.isSuccess()) {
        List<Database.Error> errs = matchResult.getErrors();
        for (Database.Error err : errs) {
          System.debug(err.getMessage());
        }
        matchError = true;
      } else {
        // Check if duplicates are found according to the matching rule.
        if (!matchResult.getMatchRecords().isEmpty()) {
          System.debug('Duplicate record(s) found with matching rule: ' + matchResult.getRule());
          duplicatesFound = true;
          // Get information about the duplicates.
          for (Datacloud.MatchRecord matchRecord : matchResult.getMatchRecords()) {
            System.debug('Duplicate record: ' + matchRecord.getRecord());
          }
        }
      }
    }
  }

  // Insert the record only if no duplicates were found and no errors occurred.
  if (!duplicatesFound && !matchError) {
    insert(acct);
    System.debug('Account inserted.');
  }

}
```

#### Signature

`public static List<Datacloud.FindDuplicatesResult> findDuplicates(List<SObject> sObjects)`


#### Parameters

- **_sObjects_**:

  Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)\>

  An array of sObjects for which you want to find duplicates.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[FindDuplicatesResult](https://developer.salesforce.com/docs/platform/apex-ref/references/findduplicatesresult/apex-class-datacloud-findduplicatesresult.md#findduplicatesresult-class)>
