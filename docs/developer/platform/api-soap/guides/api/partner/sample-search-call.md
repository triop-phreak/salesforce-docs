---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bab016ea3e2e0c489b43da2e6e1a317ff3fb96cbc865204f33721615b14e767
title: Sample search Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sample-search-call.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sample-search-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35b46b039b884c83d1e7e4d1fdcb1bd5fec6534a33aca53da13efa7f60cbf0ee
products:
  - Salesforce Platform
---

# Sample search Call

The following Java and C# examples show how to use the [`search()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-search.md) call for the partner WSDL. Each example accepts a phone number string value that is used in the SOQL query. The search call looks for phone fields that match the passed in phone value in all contacts, leads, and accounts. Next, the example iterates through the returned search results that contain the matching records, adds them to arrays, and writes their field values to the console. The record fields returned correspond to the fields specified in the SOQL query for each record type.

To execute the sample method, you can use the corresponding Java or C# template class provided in [Examples Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-examples.md).

## Java Example



```codesegment
public void searchSample(String phoneNumber) {
    try {
        // Example of phoneNumber format: 4155551212
        String soslQuery =
            "FIND {" + phoneNumber + "} IN Phone FIELDS " +
            "RETURNING " +
            "Contact(Id, Phone, FirstName, LastName), " +
            "Lead(Id, Phone, FirstName, LastName)," +
            "Account(Id, Phone, Name)";
        // Perform SOSL query
        SearchResult sResult = partnerConnection.search(soslQuery);
        // Get the records returned by the search result
        SearchRecord[] records = sResult.getSearchRecords();
        // Create lists of objects to hold search result records
        List<SObject> contacts = new ArrayList<SObject>();
        List<SObject> leads = new ArrayList<SObject>();
        List<SObject> accounts = new ArrayList<SObject>();

        // Iterate through the search result records
        // and store the records in their corresponding lists
        // based on record type.
        if (records != null && records.length > 0) {
          for (int i = 0; i < records.length; i++){
            SObject record = records[i].getRecord();
            if (record.getType().toLowerCase().equals("contact")) {
              contacts.add(record);
            } else if (record.getType().toLowerCase().equals("lead")){
              leads.add(record);
            } else if (record.getType().toLowerCase().equals("account")) {
              accounts.add(record);
            }
          }
          // Display the contacts that the search returned
          if (contacts.size() > 0) {
            System.out.println("Found " + contacts.size() +
                " contact(s):");
            for (SObject contact : contacts) {
              System.out.println(contact.getId() + " - " +
                  contact.getField("FirstName") + " " +
                  contact.getField("LastName") + " - " +
                  contact.getField("Phone")
              );
            }
          }
          // Display the leads that the search returned
          if (leads.size() > 0) {
            System.out.println("Found " + leads.size() +
                " lead(s):");
            for (SObject lead : leads) {
              System.out.println(lead.getId() + " - " +
                  lead.getField("FirstName") + " " +
                  lead.getField("LastName") + " - " +
                  lead.getField("Phone")
              );
            }
          }
          // Display the accounts that the search returned
          if (accounts.size() > 0) {
            System.out.println("Found " +
                accounts.size() + " account(s):");
            for (SObject account : accounts) {
              System.out.println(account.getId() + " - " +
                  account.getField("Name") + " - " +
                  account.getField("Phone")
              );
            }
          }
        } else {
          // The search returned no records
          System.out.println("No records were found for the search.");
        }
      } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}
```

## C# Example



```codesegment
public void searchSample(String phoneNumber)
{
    try
    {
        // Example of phoneNumber format: 4155551212
        String soslQuery =
            "FIND {" + phoneNumber + "} IN Phone FIELDS " +
            "RETURNING " +
            "Contact(Id, Phone, FirstName, LastName), " +
            "Lead(Id, Phone, FirstName, LastName)," +
            "Account(Id, Phone, Name)";
        // Perform SOSL query
        SearchResult sResult = binding.search(soslQuery);
        // Get the records returned by the search result
        SearchRecord[] records = sResult.searchRecords;
        // Create lists of objects to hold search result records
        ArrayList contacts = new System.Collections.ArrayList();
        ArrayList leads = new System.Collections.ArrayList();
        ArrayList accounts = new System.Collections.ArrayList();

        // Iterate through the search result records
        // and store the records in their corresponding lists
        // based on record type.
        if ((records != null) && (records.Length > 0))
        {
            for (int i = 0; i < records.Length; i++)
            {
                sObject record = records[i].record;

                if (record.type.ToLower().Equals("contact"))
                {
                    contacts.Add(record);
                }
                else if (record.type.ToLower().Equals("lead"))
                {
                    leads.Add(record);
                }
                else if (record.type.ToLower().Equals("account"))
                {
                    accounts.Add(record);
                }
            }
            // Display the contacts that the search returned
            if (contacts.Count > 0)
            {
                Console.WriteLine("Found " + contacts.Count + " contact(s):");
                for (int i = 0; i < contacts.Count; i++)
                {
                    sObject c = (sObject)contacts[i];
                    Console.WriteLine(c.Any[0].InnerText + " - " +
                                c.Any[2].InnerText + " " +
                                c.Any[3].InnerText + " - " + c.Any[1].InnerText);
                }
            }
            // Display the leads that the search returned
            if (leads.Count > 0)
            {
                Console.WriteLine("Found " + leads.Count + " lead(s):");
                for (int i = 0; i < leads.Count; i++)
                {
                    sObject l = (sObject)leads[i];
                    Console.WriteLine(l.Any[0].InnerText + " - " +
                                l.Any[2].InnerText + " " +
                                l.Any[3].InnerText + " - " + l.Any[1].InnerText);
                }
            }
            // Display the accounts that the search returned
            if (accounts.Count > 0)
            {
                Console.WriteLine("Found " + accounts.Count + " account(s):");
                for (int i = 0; i < accounts.Count; i++)
                {
                    sObject a = (sObject)accounts[i];
                    Console.WriteLine(a.Any[0].InnerText + " - " +
                                    a.Any[2].InnerText + " - " +
                                    a.Any[1].InnerText);
                }
            }
        }
        else
        {
            // The search returned no records
            Console.WriteLine("No records were found for the search.");
        }
    }
    catch (SoapException e)
    {
        Console.WriteLine("An unexpected error has occurred: " + e.Message +
            " Stack trace: " + e.StackTrace);
    }
}
```
