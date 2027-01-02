---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df7de14dd130e24a0c8dbe9e230247fab87df184807d6625d534b802be6e62c
title: Credit Points to Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-credit-points-to-members.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-credit-points-to-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 541a7bf7b6b9fd3023da5262cb95613c8d08f283ec8a80cbb5fec1de71b3483c
products:
  - Loyalty Management
---

# Credit Points to Members

Credit pre-calculated points to a loyalty member on every transaction.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/credit Points
```

The request and response parameters vary depending on the input and output parameters configured for the _CreditPointsToMembers_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
   "processParameters":[
      {
         "TransactionJournal":{
            "ActivityDate":"2023-08-27T00:00:00Z",
            "ExternalTransactionNumber":"1",
            "InvoiceDate":"2023-08-23",
            "JournalTypeName":"Accrual",
            "MemberId":"0lMRM0000004G5h2AE",
            "TransactionAmount":"45.0",
            "CurrencyIsoCode":"USD",
            "Status":"Processed"
         },
         "PointsToCredit":100.0
      }
   ]
}
```

Here's an example with a membership number:


```nolang
{
   "processParameters":[
      {
         "TransactionJournal":{
            "ActivityDate":"2023-08-27T00:00:00Z",
            "ExternalTransactionNumber":"1",
            "InvoiceDate":"2023-08-23",
            "JournalTypeName":"Accrual",
            "MembershipNumber":"M1256",
            "TransactionAmount":"45.0",
            "CurrencyIsoCode":"USD",
            "Status":"Processed"
         },
         "PointsToCredit":100.0
      }
   ]
}
```

## Sample JSON Response


```nolang
{
   "message":null,
   "outputParameters":{
      "outputParameters":{
         "results":[
            {
               "PointsCredited":100.0
            }
         ]
      }
   },
   "simulationDetails":{
      
   },
   "status":true
}
```

**See Also**  


-   [*Loyalty Management Help*: Create a Process Using Credit Points to Member Process Template](https://help.salesforce.com/s/articleView?id=bapi_task_credit_points_process_template.htm)

