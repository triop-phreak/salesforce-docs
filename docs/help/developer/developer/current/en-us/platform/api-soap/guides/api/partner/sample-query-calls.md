---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64ceec5d22720aed646c7aad5df81fc60854501a5484423ab936c1a88ebc48a9
title: Sample query and queryMore Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sample-query-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sample-query-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e849605affc1afd5ace9f13beca58b19f56e26f76fb3f629cb7ec2de2aaff361
products:
  - Salesforce Platform
---

# Sample query and queryMore Calls

The following Java and C# examples show usage of the [`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md) and [`queryMore()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-querymore.md) calls for the partner WSDL. Each example sets the batch size of the query to 250 items returned. It then performs a query call to get the first name and last name of all contacts and iterates through the contact records returned. For each contact, it writes the contact’s first name and last name to the output, or only the last name if the first name is null. Finally, if there are more items to be returned by the query, as indicated by a `QueryResult.done` property value of `false`, it calls [`queryMore()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-querymore.md) to get the next batch of items, and repeats the process until no more records are returned.

To execute the sample method, you can use the corresponding Java or C# template class provided in [Examples Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-examples.md).

## Java Example



```codesegment
public void querySample() {
    try {
        // Set query batch size
        partnerConnection.setQueryOptions(250);

        // SOQL query to use
        String soqlQuery = "SELECT FirstName, LastName FROM Contact";
        // Make the query call and get the query results
        QueryResult qr = partnerConnection.query(soqlQuery);

        boolean done = false;
        int loopCount = 0;
        // Loop through the batches of returned results
        while (!done) {
            System.out.println("Records in results set " + loopCount++
                    + " - ");
            SObject[] records = qr.getRecords();
            // Process the query results
            for (int i = 0; i < records.length; i++) {
                SObject contact = records[i];
                Object firstName = contact.getField("FirstName");
                Object lastName = contact.getField("LastName");
                if (firstName == null) {
                    System.out.println("Contact " + (i + 1) +
                            ": " + lastName
                    );
                } else {
                    System.out.println("Contact " + (i + 1) + ": " +
                            firstName + " " + lastName);
                }
            }
            if (qr.isDone()) {
                done = true;
            } else {
                qr = partnerConnection.queryMore(qr.getQueryLocator());
            }
        }
    } catch(ConnectionException ce) {
        ce.printStackTrace();
    }
    System.out.println("\nQuery execution completed.");
}
```

## C# Example



```codesegment
public void querySample()
{
    try
    {
        QueryResult qr = null;
        binding.QueryOptionsValue = new sforce.QueryOptions();
        binding.QueryOptionsValue.batchSize = 250;
        binding.QueryOptionsValue.batchSizeSpecified = true;

        qr = binding.query("SELECT FirstName, LastName FROM Contact");

        bool done = false;
        int loopCount = 0;
        while (!done)
        {
            Console.WriteLine("\nRecords in results set " +
                Convert.ToString(loopCount++)
                    + " - ");
            // Process the query results
            for (int i = 0; i < qr.records.Length; i++)
            {
                sforce.sObject con = qr.records[i];
                string fName = con.Any[0].InnerText;
                string lName = con.Any[1].InnerText;
                if (fName == null)
                    Console.WriteLine("Contact " + (i + 1) + ": " + lName);
                else
                    Console.WriteLine("Contact " + (i + 1) + ": " + fName
                        + " " + lName);
            }

            if (qr.done)
                done = true;
            else
                qr = binding.queryMore(qr.queryLocator);
        }
    }
    catch (SoapException e)
    {
        Console.WriteLine("An unexpected error has occurred: " + e.Message +
            " Stack trace: " + e.StackTrace);
    }
    Console.WriteLine("\nQuery execution completed.");
}
```
