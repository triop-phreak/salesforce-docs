---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e60101ab2dd1c17024ab7b5beecdde5e974bb38e870d2e3f574b5fe18a175e0
title: retrieve()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6df71d1abcd4803a9a213423407dd840b30450f667b02442390f9ef22e25d82b
products:
  - Salesforce Platform
---

# retrieve()

Retrieves one or more records based on the specified IDs.

## Syntax

```java
sObject[] result = connection.retrieve(string fieldList, string sObjectType, ID ids[]);
```

## Usage

Use the `retrieve()` call to retrieve individual records from an object. The client application passes the list of fields to retrieve, the object, and an array of record IDs to retrieve. The `retrieve()` call doesn’t return records that have been deleted.

In general, you use `retrieve()` when you know in advance the IDs of the records to retrieve. Use `query()` instead to obtain records when you don’t know the IDs or when you want to specify other selection criteria.

Client applications can use `retrieve()` to perform a client-side join. For example, a client application can run a `query()` to obtain a set of [Opportunity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm) records, iterate through the returned opportunity records, obtain the `accountId` for each opportunity, and then call `retrieve()` to obtain [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) information for each `accountId`.

Records for certain objects can’t be retrieved via the API. To retrieve a record via the `retrieve()` call, its object must be configured as retrievable (`retrieveable` is `true`). To determine whether an object can be retrieved, your client application can invoke the [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md) call on the object and inspect its `retrievable` property.

Your client application must be logged in with sufficient access rights to retrieve records within the specified object and to retrieve the fields in the specified field list. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/platform/api/guide/calls.md).

## Sample Code—Java

This sample retrieves the Id, Name, and Website of the specified Account records. It writes the fields of the retrieved records to the console.



```codesegment
public void retrieveRecords(String[] ids) {
   try {
      SObject[] sObjects = connection.retrieve("ID, Name, Website",
            "Account", ids);
      // Verify that some objects were returned.
      // Even though we began with valid object IDs,
      // someone else might have deleted them in the meantime.
      if (sObjects != null) {
         for (int i = 0; i < sObjects.length; i++) {
            // Cast the SObject into an Account object
            Account retrievedAccount = (Account) sObjects[i];
            if (retrievedAccount != null) {
               System.out.println("Account ID: " + retrievedAccount.getId());
               System.out.println("Account Name: " + retrievedAccount.getName());
               System.out.println("Account Website: "
                     + retrievedAccount.getWebsite());
            }
         }
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample retrieves the Id, Name, and Website of the specified Account records. It writes the fields of the retrieved records to the console.



```codesegment
public void retrieveRecords(String[] ids)
{
   try
   {
      sObject[] sObjects = binding.retrieve("ID, Name, Website",
            "Account", ids);
      // Verify that some objects were returned.
      // Even though we began with valid object IDs,
      // someone else might have deleted them in the meantime.
      if (sObjects != null)
      {
         for (int i = 0; i < sObjects.Length; i++)
         {
            // Cast the SObject into an Account object
            Account retrievedAccount = (Account)sObjects[i];
            if (retrievedAccount != null)
            {
               Console.WriteLine("Account ID: " + retrievedAccount.Id);
               Console.WriteLine("Account Name: " + retrievedAccount.Name);
               Console.WriteLine("Account Website: "
                     + retrievedAccount.Website);
            }
         }
      }
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
}
```

## Arguments

| Name          | Type   | Description                                                                                                                                                                                                                                                                              |
| ------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fieldList`   | string | List of one or more fields in the specified object, separated by commas. You must specify valid field names and must have read-level permissions to each specified field. The fieldList defines the ordering of fields in the [`result`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-retrieve.md).                  |
| `sObjectType` | string | Object from which to retrieve data. The specified value must be a valid object for your organization. For a complete list of objects, see [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).      |
| `ids`         | ID[]   | Array of one or more IDs of the objects to retrieve. You can pass a maximum of 2000 object IDs to the `retrieve()` call. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |

## Response

| Name     | Type      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `result` | sObject[] | Array of one or more [sObjects](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) representing individual records of the specified object. The number of sObject returned in the array matches the number of IDs passed into the `retrieve()` call. If you don’t have access to an object or if a passed ID is invalid, the array returns `null` for that object. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`InvalidFieldFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
