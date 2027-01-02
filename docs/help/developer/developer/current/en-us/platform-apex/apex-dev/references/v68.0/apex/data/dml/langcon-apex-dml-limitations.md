---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07bcad7f751547295513ad94b8d2bccc31391f1be8b31077681c71c55782eb4d
title: Things You Should Know about Data in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/dml/langcon-apex-dml-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac2fd5dac9e64de23c2ac50817bf22566a5b97cad6f146ba9c2133a7ca1d8a0
products:
  - Salesforce Platform
---

# Things You Should Know about Data in Apex

- **Non-Null Required Fields Values and Null Fields**: When inserting new records or updating required fields on existing records, you must supply non-`null` values for all required fields. Unlike the SOAP API, Apex allows you to change field values to `null` without updating the `fieldsToNull` array on the sObject record. The API requires an update to this array due to the inconsistent handling of `null` values by many SOAP providers. Because Apex runs solely on the Lightning Platform, this workaround is unnecessary.
- **DML Not Supported with Some sObjects**: DML operations are not supported with certain sObjects. See [sObjects That Don’t Support DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/reference/dml/apex-dml-non-dml-objects.md).
- **String Field Truncation and API Version**: Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.
- **sObject Properties to Enable DML Operations**: To be able to insert, update, delete, or undelete an sObject record, the sObject must have the corresponding property (`createable`, `updateable`, `deletable`, or `undeletable` respectively) set to `true`.
- **ID Values**: The `insert` statement automatically sets the ID value of all new sObject records. Inserting a record that already has an ID—and therefore already exists in your organization's data—produces an error. See [Lists](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-lists.md) for more information. The `insert` and `update` statements check each batch of records for duplicate ID values. If there are duplicates, the first five are processed. For the sixth and all additional duplicate IDs, the SaveResult for those entries is marked with an error similar to the following: `Maximum number of duplicate updates in one batch (5 allowed). Attempt to update Id more than once in this API call: number_of_attempts.`, where _number_of_attempts_ is a placeholder. The ID of an updated sObject record cannot be modified in an `update` statement, but related record IDs can.
- **Fields With Unique Constraints**: For some sObjects that have fields with unique constraints, inserting duplicate sObject records results in an error. For example, inserting CollaborationGroup sObjects with the same names results in an error because CollaborationGroup records must have unique names.
- **System Fields Automatically Set**: When inserting new records, system fields such as `CreatedDate`, `CreatedById`, and `SystemModstamp` are automatically updated. You cannot explicitly specify these values in your Apex. Similarly, when updating records, system fields such as `LastModifiedDate`, `LastModifiedById`, and `SystemModstamp` are automatically updated.
- **Maximum Number of Records Processed by DML Statement**: You can pass a maximum of 10,000 sObject records to a single `insert`, `update`, `delete`, and `undelete` method.

  Each `upsert` statement consists of two operations, one for inserting records and one for updating records. Each of these operations is subject to the runtime limits for `insert` and `update`, respectively. For example, if you upsert more than 10,000 records and all of them are being updated, you receive an error. (See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md))

- **Upsert and Foreign Keys**: You can use foreign keys to upsert sObject records if they have been set as reference fields. For more information, see [Field Types](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm) in the _Object Reference for Salesforce._
- **Creating Records for Multiple Object Types**:

  As with the SOAP API, you can create records in Apex for multiple object types, including custom objects, in one DML call with API version 20.0 and later. For example, you can create a contact and an account in one call. You can create records for up to 10 object types in one call.

  Records are saved in the same order that they’re entered in the sObject input array. If you’re entering new records that have a parent-child relationship, the parent record must precede the child record in the array. For example, if you’re creating a contact that references an account that’s also being created in the same call, the account must have a smaller index in the array than the contact does. The contact references the account by using an `External ID` field.

  You can’t add a record that references another record of the same object type in the same call. For example, the Contact object has a `Reports To` field that’s a reference to another contact. You can’t create two contacts in one call if one contact uses the `Reports To` field to reference a second contact in the input array. You can create a contact that references another contact that has been previously created.

  Records for multiple object types are broken into multiple chunks by Salesforce. A chunk is a subset of the input array, and each chunk contains records of one object type. Data is committed on a chunk-by-chunk basis. Any Apex triggers that are related to the records in a chunk are invoked once per chunk. Consider an sObject input array that contains the following set of records:

  

  ```apex
  account1, account2, contact1, contact2, contact3, case1, account3, account4, contact4
  ```

  Salesforce splits the records into five chunks:

  1.  `account1, account2`
  2.  `contact1, contact2, contact3`
  3.  `case1`
  4.  `account3, account4`
  5.  `contact4`
      Each call can process up to 10 chunks. If the sObject array contains more than 10 chunks, you must process the records in more than one call. For additional information about this feature, see [Creating Records for Different Object Types](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_create.htm#MixedSaveTitle) in the _[SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)_.

  **note:** For Apex, the chunking of the input array for an insert or update DML operation has two possible causes: the existence of multiple object types or the default chunk size of 200. If chunking in the input array occurs because of both of these reasons, each chunk is counted toward the limit of 10 chunks. If the input array contains only one type of sObject, you won’t hit this limit. However, if the input array contains at least two sObject types and contains a high number of objects that are chunked into groups of 200, you might hit this limit. For example, if you have an array that contains 1,001 consecutive leads followed by 1,001 consecutive contacts, the array will be chunked into 12 groups: Two groups are due to the different sObject types of Lead and Contact, and the remaining are due to the default chunking size of 200 objects. In this case, the insert or update operation returns an error because you reached the limit of 10 chunks in hybrid arrays. The workaround is to call the DML operation for each object type separately.

- **DML and Knowledge Objects**: To execute DML code on knowledge articles (KnowledgeArticleVersion types such as the custom FAQ\_\_kav article type), the running user must have the Knowledge User feature license. Otherwise, calling a class method that contains DML operations on knowledge articles results in errors. If the running user isn’t a system administrator and doesn’t have the Knowledge User feature license, calling any method in the class returns an error even if the called method doesn’t contain DML code for knowledge articles but another method in the class does. For example, the following class contains two methods, only one of which performs DML on a knowledge article. A non-administrator non-knowledge user who calls the `doNothing` method will get the following error: `DML operation UPDATE not allowed on FAQ__kav`

  

  ```apex

  public with sharing class KnowledgeAccess {

    public void doNothing() {
    }

    public void DMLOperation() {
      FAQ__kav[] articles = [SELECT Id FROM FAQ__kav WHERE PublishStatus = 'Draft' and Language = 'en_US' WITH USER_MODE];
      update as user articles;
    }

  }
  ```

  As a workaround, cast the input array to the DML statement from an array of FAQ\_\_kav articles to an array of the generic sObject type as follows:

  

  ```apex
  public void DMLOperation() {
      FAQ__kav[] articles = [SELECT id FROM FAQ__kav WHERE PublishStatus = 'Draft' and Language = 'en_US' WITH USER_MODE];
      update as user (sObject[]) articles;
  }
  ```
