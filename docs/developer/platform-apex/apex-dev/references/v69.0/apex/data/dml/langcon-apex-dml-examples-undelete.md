---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 212cedc4fac7cd9f4a7a822194ba2ad46bc53e0f0a46a506750e0e8c8cd3a12b
title: Restoring Deleted Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/dml/langcon-apex-dml-examples-undelete.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-undelete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c32deb9cbccf9ff0a8363899e7204b8d707c3858cbaa64880d6b2f9e0683f420
products:
  - Salesforce Platform
---

# Restoring Deleted Records

After you have deleted records, the records are placed in the Recycle Bin for 15 days, after which they are permanently deleted. While the records are still in the Recycle Bin, you can restore them using the `undelete` operation. If you accidentally deleted some records that you want to keep, restore them from the Recycle Bin.

## Example

The following example undeletes an account named 'Universal Containers'. The `ALL ROWS` keyword queries all rows for both top level and aggregate relationships, including deleted records and archived activities.



```apex
Account a = new Account(Name='Universal Containers');
insert as user a;
insert as user new Contact(LastName='Carter',AccountId=a.Id);
delete as user a;

Account[] savedAccts = [SELECT Id, Name FROM Account WHERE Name = 'Universal Containers' WITH USER_MODE ALL ROWS];
try {
    undelete as user savedAccts;
} catch (DmlException e) {
    // Process exception here
}
```

**note:** For more information on processing `DmlException`s, see [ Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).

## Undelete Considerations

Note the following when using the `undelete` statement.

- You can undelete records that were deleted as the result of a merge. However, the merge reparents the child objects, and that reparenting can’t be undone.
- To identify deleted records, including records deleted as a result of a merge, use the `ALL ROWS` parameters with a SOQL query.
- See [Referential Integrity When Deleting and Restoring Records](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-delete.md#referential-integrity-when-deleting-and-restoring-records).

**See Also**

- [Querying All Records with a SOQL Statement](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-query-all-rows.md)
