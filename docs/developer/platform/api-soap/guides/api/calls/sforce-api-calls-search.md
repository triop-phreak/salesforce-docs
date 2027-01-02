---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e3aee7bc98a44991487a87480bc55b1b7e58864ff46c2764a6837aca478cbe8
title: search()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-search.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec9856f962134207ca3eca6c996bbe67e2de84e34cd4b5107e1c743294924192
products:
  - Salesforce Platform
---

# search()

Executes a text search in your organization's data.

## Syntax

```java
SearchResult = connection.search(String searchString);
```

## Usage

Use [`search()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-search.md) to search for records based on a search string. The search call supports searching custom objects. For an extensive discussion about the syntax and rules used for text searches, see the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).

Certain objects cannot be searched via the API, such as [Attachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachment.htm) objects. To search an object via the search() call, the object must be configured as searchable (`isSearchable` is `true`). To determine whether an object can be searched, your client application can invoke the [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md) call on the object and inspect its `searchable` property.

## Sample Code—Java

This sample makes the `search()` call by passing it a SOSL query, which returns contacts, leads, and accounts whose phone fields contain a specified value. Next, it gets the sObject records from the results and stores the records in arrays depending on the record type. Finally, it writes the fields of the returned contacts, leads, and accounts to the console.



```codesegment
public void searchSample() {
            try {
            // Perform the search using the SOSL query.
            SearchResult sr = connection.search(
            "FIND {4159017000} IN Phone FIELDS RETURNING "
            + "Contact(Id, Phone, FirstName, LastName), "
            + "Lead(Id, Phone, FirstName, LastName), "
            + "Account(Id, Phone, Name)");

            // Get the records from the search results.
            SearchRecord[] records = sr.getSearchRecords();

            ArrayList<Contact> contacts = new ArrayList<Contact>();
            ArrayList<Lead> leads = new ArrayList<Lead>();
            ArrayList<Account> accounts = new ArrayList<Account>();

            // For each record returned, find out if it's a
            // contact, lead, or account and add it to the
            // appropriate array, then write the records
            // to the console.
            if (records.length > 0) {
            for (int i = 0; i < records.length; i++) {
            SObject record = records[i].getRecord();
            if (record instanceof Contact) {
            contacts.add((Contact) record);
            } else if (record instanceof Lead) {
            leads.add((Lead) record);
            } else if (record instanceof Account) {
            accounts.add((Account) record);
            }
            }

            System.out.println("Found " + contacts.size() + " contacts.");
            for (Contact c : contacts) {
            System.out.println(c.getId() + ", " + c.getFirstName() + ", "
            + c.getLastName() + ", " + c.getPhone());
            }
            System.out.println("Found " + leads.size() + " leads.");
            for (Lead d : leads) {
            System.out.println(d.getId() + ", " + d.getFirstName() + ", "
            + d.getLastName() + ", " + d.getPhone());
            }
            System.out.println("Found " + accounts.size() + " accounts.");
            for (Account a : accounts) {
            System.out.println(a.getId() + ", " + a.getName() + ", "
            + a.getPhone());
            }
            } else {
            System.out.println("No records were found for the search.");
            }
            } catch (Exception ce) {
            ce.printStackTrace();
            }
            }
```

## Sample Code—C

This sample makes the `search()` call by passing it a SOSL query, which returns contacts, leads, and accounts whose phone fields contain a specified value. Next, it gets the sObject records from the results and stores the records in arrays depending on the record type. Finally, it writes the fields of the returned contacts, leads, and accounts to the console.



```classsearch_csharp_enterprise
public void searchSample()
            {
            try
            {
            // Perform the search using the SOSL query.
            SearchResult sr = binding.search(
            "FIND {4159017000} IN Phone FIELDS RETURNING "
            + "Contact(Id, Phone, FirstName, LastName), "
            + "Lead(Id, Phone, FirstName, LastName), "
            + "Account(Id, Phone, Name)");

            // Get the records from the search results.
            SearchRecord[] records = sr.searchRecords;

            List<Contact> contacts = new List<Contact>();
            List<Lead> leads = new List<Lead>();
            List<Account> accounts = new List<Account>();

            // For each record returned, find out if it's a
            // contact, lead, or account and add it to the
            // appropriate array, then write the records
            // to the console.
            if (records.Length > 0)
            {
            for (int i = 0; i < records.Length; i++)
            {
            sObject record = records[i].record;
            if (record is Contact)
            {
            contacts.Add((Contact)record);
            }
            else if (record is Lead)
            {
            leads.Add((Lead)record);
            }
            else if (record is Account)
            {
            accounts.Add((Account)record);
            }
            }

            Console.WriteLine("Found " + contacts.Count + " contacts.");
            foreach (Contact c in contacts)
            {
            Console.WriteLine(c.Id + ", " +
            c.FirstName + ", " +
            c.LastName + ", " +
            c.Phone);
            }
            Console.WriteLine("Found " + leads.Count + " leads.");
            foreach (Lead d in leads)
            {
            Console.WriteLine(d.Id + ", " +
            d.FirstName + ", " +
            d.LastName + ", " +
            d.Phone);
            }
            Console.WriteLine("Found " + accounts.Count + " accounts.");
            foreach (Account a in accounts)
            {
            Console.WriteLine(a.Id + ", " +
            a.Name + ", " +
            a.Phone);
            }
            }
            else
            {
            Console.WriteLine("No records were found for the search.");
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

| Name     | Type   | Description                                                                                                                                                                                                                                                                                                                                    |
| -------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search` | string | Search string that specifies the text expression to search for, the scope of fields to search, the list of objects and fields to retrieve, and the maximum number of records to return. For more information, see the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/). |

## Response

[SearchResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-search-searchresult.md)

## Fault

[`InvalidFieldFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`MalformedSearchFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
