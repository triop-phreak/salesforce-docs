---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045b67dc9ac63d1823bd5e2ded0bda0f2da3ba3451db1c479925b3f9e29968a6
title: merge()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-merge.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3511ea8f0a1158068756abb7130fb170e09442d68846c58a9b525e4e39bf91f4
products:
  - Salesforce Platform
---

# merge()

Combines up to three records of the same type into one record. The input is an array of `MergeRequest` elements, each of which specifies the records to combine. The output is a [MergeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge-mergeresult.md) object that contains information about the result of the merge.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Syntax

```nolang
MergeResult[]= connection.merge(MergeRequest[] mergeRequests);
```

## Usage

Use `merge()` to combine records of the same object type into one of the records, known as the main record. `merge()` deletes the other records, known as the victim records. If a victim record has related records, `merge()` makes the main record the new parent of the related records.

## Rules and Guidelines

**Values from non-main records**

Before you call `merge()`, decide if you want field values in the non-main records to supersede the main record values. If you do, set the field names and values in the record identified by the [`masterRecord`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.md) of the `MergeRequest`.

**Contacts, Leads, and Data Privacy Records**

When you merge contacts or leads that have corresponding data privacy records based on the Individual object, `merge()` determines the correct data privacy record to associate with the main record.

- If you selected the option to retain the most recently updated data privacy record for merging leads and contacts, `merge()` selects the most recently updated data privacy record.
- Otherwise, `merge()` selects the data privacy record already associated with the main record.

**Successive merges**

Because `merge()` handles each `MergeResult` element in the input argument as a separate transaction, you can successively merge several records into the same main record.

To perform successive merges, call `merge()` with an array of `MergeResult` elements. For each `MergeResult` element, set:

- `masterRecord` to the main record ID.
- Each element in the `recordToMergeIds` array to the ID of a record you want to combine into the main record.

**Deleted records:** Use [`queryAll()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-queryall.md) to view records that have been deleted during a merge.

**List merged records**

To find all records that have been merged since a given point in time, call [`queryAll()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-queryall.md) with a SELECT statement. For example:



```soql
SELECT Id FROM Contact WHERE isDeleted=true and masterRecordId != null
   AND SystemModstamp > 2006-01-01T23:01:01+01:00
```

**Supported Object Types**

The supported object types are [Lead](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lead.htm), [Contact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm), [Account, Person Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm), and [Individual](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_individual.htm). You can only merge objects of the same type. For example, leads can be merged only with leads.

**Account Hierarchies**

When you merge accounts that are part of an account hierarchy, `merge()` tries to set the victims’ child records as children of the main record. If this action causes a cyclical relationship, `merge()` returns an error.

**Contacts Reports To relationships**

When you merge contacts that have a value for the `ReportsToId` field, `merge()` tries to add the victims’ `ReportsToId` value to the main record. If this action causes a cyclical relationship, `merge()`reports an error.

**Contacts and portal users**

When you want to merge a contact victim record that has an associated portal user, set `AdditionalInformationMap` for victim record’s `MergeRequest` element. You can only merge 1 victim with a portal user into the main record. In Salesforce Classic, you can’t merge person accounts that are enabled to use a Customer Portal.

**Considerations**

The following limits apply to any merge request:

- Up to 200 merge requests can be made in a single SOAP call.
- Up to three records can be merged in a single request, including the main record. This limit is the same as the limit enforced by the Salesforce user interface. To merge more than 3 records, do a successive merge.
- External ID fields can’t be used with `merge()`.
- If you selected the option to retain the most recently updated data privacy record for merging leads and contacts, but the caller doesn’t have CRUD permission for the selected data privacy record, the merge process selects the data privacy record already associated with the main record.

**Redundant relationships**

You can’t merge accounts or person accounts that are related to the same contact. Remove redundant account-contact relationships before you try to merge accounts.

**note:** Starting with API version 15.0, if you specify a value for a field that contains a string, and the value is too large for the field, the call fails, and an error is returned. In previous versions of the API the value was truncated and the call succeeded. If you wish to keep the old behavior with versions 15.0 and later, use the [AllowFieldTruncationHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-allowfieldtruncation.md) SOAP header.

## Sample Code—Java

This sample merges a victim account with a main account. It creates 2 accounts and attaches a note to the victim. After the merge, the code prints the ID of the victim account and the number of child records updated. In this example, the number of updated records is one, because the note of the merged account is moved to the main account.



```codesegment
public Boolean mergeRecords() {
   Boolean success = false;
   // Array to hold the results
   String[] accountIds = new String[2];
   try {
      // Create two accounts to merge
      Account[] accounts = new Account[2];
      Account masterAccount = new Account();
      masterAccount.setName("MasterAccount");
      masterAccount.setDescription("The Account record to merge with.");
      accounts[0] = masterAccount;
      Account accountToMerge = new Account();
      accountToMerge.setName("AccountToMerge");
      accountToMerge
            .setDescription("The Account record that will be merged.");
      accounts[1] = accountToMerge;
      SaveResult[] saveResults = connection.create(accounts);

      if (saveResults.length > 0) {
         for (int i = 0; i < saveResults.length; i++) {
            if (saveResults[i].isSuccess()) {
               accountIds[i] = saveResults[i].getId();
               System.out.println("Created Account ID: "
                     + accountIds[i]);
            } else {
               // If any account is not created,
               // print the error returned and exit
               System.out
                     .println("An error occurred while creating account."
                           + " Error message: "
                           + saveResults[i].getErrors()[0].getMessage());
               return success;
            }
         }
      }

      // Set the Ids of the accounts
      masterAccount.setId(accountIds[0]);
      accountToMerge.setId(accountIds[1]);

      // Attach a note to the account to be merged with the master,
      // which will get re-parented after the merge
      Note note = new Note();
      System.out.println("Attaching note to record " +
            accountIds[1]);
      note.setParentId(accountIds[1]);
      note.setTitle("Merged Notes");
      note.setBody("This note will be moved to the "
            + "MasterAccount during merge");
      SaveResult[] sRes = connection.create(new SObject[] { note });
      if (sRes[0].isSuccess()) {
         System.out.println("Created Note record.");
      } else {
         Error[] errors = sRes[0].getErrors();
         System.out.println("Could not create Note record: "
               + errors[0].getMessage());
      }

      // Perform the merge
      MergeRequest mReq = new MergeRequest();
      masterAccount.setDescription("Was merged");
      mReq.setMasterRecord(masterAccount);
      mReq.setRecordToMergeIds(new String[] { saveResults[1].getId() });
      MergeResult mRes = connection.merge(new MergeRequest[] { mReq })[0];

      if (mRes.isSuccess())
      {
         System.out.println("Merge successful.");
         // Write the IDs of merged records
         for(String mergedId : mRes.getMergedRecordIds()) {
            System.out.println("Merged Record ID: " + mergedId);
         }
         // Write the updated child records. (In this case the note.)
         System.out.println(
               "Child records updated: " + mRes.getUpdatedRelatedIds().length);
         success = true;
      } else {
         System.out.println("Failed to merge records. Error message: " +
               mRes.getErrors()[0].getMessage());
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
   return success;
}
```

## Sample Code—C&#35;

This sample merges a victim account with a main account. It creates 2 accounts and attaches a note to the victim. After the merge, the code prints the ID of the victim account and the number of child records updated. In this example, the number of updated records is one, because the note of the merged account is moved to the main account.



```codesegment
public Boolean mergeRecords()
{
   Boolean success = false;
   // Array to hold the results
   String[] accountIds = new String[2];
   try
   {
      // Create two accounts to merge
      Account[] accounts = new Account[2];
      Account masterAccount = new Account();
      masterAccount.Name = "MasterAccount";
      masterAccount.Description = "The Account record to merge with.";
      accounts[0] = masterAccount;
      Account accountToMerge = new Account();
      accountToMerge.Name = "AccountToMerge";
      accountToMerge
            .Description = "The Account record that will be merged.";
      accounts[1] = accountToMerge;
      SaveResult[] saveResults = binding.create(accounts);

      if (saveResults.Length > 0)
      {
         for (int i = 0; i < saveResults.Length; i++)
         {
            if (saveResults[i].success)
            {
               accountIds[i] = saveResults[i].id;
               Console.WriteLine("Created Account ID: "
                     + accountIds[i]);
            }
            else
            {
               // If any account is not created,
               // print the error returned and exit
               Console.WriteLine("An error occurred while creating account."
                           + " Error message: "
                           + saveResults[i].errors[0].message);
               return success;
            }
         }
      }

      // Set the Ids of the accounts
      masterAccount.Id = accountIds[0];
      accountToMerge.Id = accountIds[1];

      // Attach a note to the account to be merged with the master,
      // which will get re-parented after the merge
      Note note = new Note();
      Console.WriteLine("Attaching note to record " +
            accountIds[1]);
      note.ParentId = accountIds[1];
      note.Title = "Merged Notes";
      note.Body = "This note will be moved to the "
            + "MasterAccount during merge";
      SaveResult[] sRes = binding.create(new sObject[] { note });
      if (sRes[0].success)
      {
         Console.WriteLine("Created Note record.");
      }
      else
      {
         Error[] errors = sRes[0].errors;
         Console.WriteLine("Could not create Note record: "
               + errors[0].message);
      }

      // Perform the merge
      MergeRequest mReq = new MergeRequest();
      masterAccount.Description = "Was merged";
      mReq.masterRecord = masterAccount;
      mReq.recordToMergeIds = new String[] { saveResults[1].id };

      MergeResult mRes = binding.merge(new MergeRequest[] { mReq })[0];

      if (mRes.success)
      {
         Console.WriteLine("Merge successful.");
         // Write the IDs of merged records
         foreach (String mergedId in mRes.mergedRecordIds)
         {
            Console.WriteLine("Merged Record ID: " + mergedId);
         }
         // Write the updated child records. (In this case the note.)
         Console.WriteLine(
               "Child records updated: " + mRes.updatedRelatedIds.Length);
         success = true;
      }
      else
      {
         Console.WriteLine("Failed to merge records. Error message: " +
               mRes.errors[0].message);
      }
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
   return success;
}
```

## Arguments

This call accepts an array of MergeRequest objects. A MergeRequest object contains the following properties.

| Name                       | Type                                                              | Description                                                                                                                                                                             |
| -------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `masterRecord`             | [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) | Required. Must provide the ID of the object that other records are merged into. Optionally, provide the fields to be updated and their values.                                          |
| `recordToMergeIds`         | ID[]                                                              | Required. Minimum of one, maximum of two. The other record or records to be merged into the main record.                                                                                |
| `AdditionalInformationMap` | map                                                               | A field-value map.<ul><li>Merge a portal user ID:<ul><li>name: `PortalUserId`</li><li>value: ID of the portal user</li></ul></li><li>In all other merge cases, set to `null`.</li></ul> |

## Response

[MergeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge-mergeresult.md)[]

## Faults

[`InvalidIdFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
