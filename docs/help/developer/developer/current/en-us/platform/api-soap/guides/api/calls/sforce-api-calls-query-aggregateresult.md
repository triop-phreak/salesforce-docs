---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fecf2d01a9bb35607474d7e2982deeff28fd18a4e4e94c9fdfc4364648bf5f7
title: AggregateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-query-aggregateresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-aggregateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3cc5d28abc8b0a84502bdc5c9e988ce703d39b2465fd8bc9ae959379f08b3c
products:
  - Salesforce Platform
---

# AggregateResult

A read-only SObject that returns query results only if a query call contains an aggregate function, such as `MAX()`.

Results are returned in AggregateResult only if a `query()` or `queryMore()` call includes the aggregate function. If the call doesn't contain an aggregate function, the results are returned in the [QueryResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.md) SObject.

For example, this query returns an array of Contact records in the `records` field.



```soql
SELECT Id, LastName
FROM Contact
WHERE FirstName = 'Bob'
```

When a SOQL query contains an [aggregate function](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_agg_functions.htm), the record field returns an array of AggregateResult records. .

## Fields

Each AggregateResult object contains a separate field for each item in the `SELECT` list. For the Enterprise WSDL, retrieve the result for each item by calling `getField()` on an AggregateResult object when using WSC client framework. For the Partner WSDL, retrieve the result for each item by calling `getField()` on an object.

## Sample Code—Java



```codesegment
public void queryAggregateResult() {
  try {
    String groupByQuery = "SELECT Account.Name n, " +
        "MAX(Amount) max, MIN(Amount) min " +
        "FROM Opportunity GROUP BY Account.Name";
    QueryResult qr = connection.query(groupByQuery);
    if (qr.getSize() > 0) {
      System.out.println("Query returned " +
          qr.getRecords().length +  " results."
      );
      for (SObject sObj : qr.getRecords()) {
        AggregateResult result = (AggregateResult) sObj;
        System.out.println("aggResult.Account.Name: " +
            result.getField("n")
        );
        System.out.println("aggResult.max: " +
            result.getField("max")
        );
        System.out.println("aggResult.min: " +
            result.getField("min")
        );
        System.out.println();
      }
    } else {
      System.out.println("No results found.");
    }
    System.out.println("\nQuery successfully executed.");
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}

```

## Sample Code—C



```codesegment
private void testAggregateResult()
{
   try
   {
      QueryResult qr = null;

      binding.QueryOptionsValue = new QueryOptions();

      String soqlStr = "SELECT Name, " +
                       "MAX(Amount), " +
                       "MIN(Amount) " +
                       "FROM Opportunity " +
                       "GROUP BY Name";

      qr = binding.query(soqlStr);

      if (qr.size > 0)
      {

         for (int i = 0; i < qr.records.Length; i++)
         {

                sforce.AggregateResult ar = (AggregateResult)qr.records[i];

                foreach (XmlElement e in ar.Any)
                    Console.WriteLine(
                        "{0} - {1}",
                        e.LocalName,
                        e.InnerText
                    );

         }
      }
      else
      {
         Console.WriteLine("No records found");
      }
      Console.WriteLine("Query successfully executed.");
   }
   catch (Exception ex)
   {
      Console.WriteLine(
          "\nFailed to execute query successfully." +
          "error message was: \n" +
          ex.Message
      );

   }
}

```
