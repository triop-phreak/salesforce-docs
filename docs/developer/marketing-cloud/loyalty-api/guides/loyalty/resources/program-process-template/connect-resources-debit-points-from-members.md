---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dc94f927f820159739a4dbd92801b14168565ae8621402bd434f95efd2bb916
title: Debit Points from Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-debit-points-from-members.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-debit-points-from-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54ffbed35322f88c782d0f8ca1aaa2f00af7e7014c817b1a1d024ab826718a0
products:
  - Loyalty Management
---

# Debit Points from Members

Redeem a loyalty member’s pre-calculated points on a transaction.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/debit Points
```

The request and response parameters vary depending on the input and output parameters configured for the _DebitPointsFromMembers_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
  "processParameters": [
    {
      "TransactionJournal": {
        "ActivityDate": "2023-08-27T00:00:00Z",
        "ExternalTransactionNumber": "1",
        "InvoiceDate": "2023-08-23",
        "JournalTypeName": "Redemption",
        "MemberId":"0lMRM0000004G5h2AE",
        "TransactionAmount": "45.0",
        "CurrencyIsoCode":"USD",
        "Status":"Processed"
      },
      "PointsToDebit": 200.0
    }
  ]
}
```

Here's an example with a membership number:


```nolang
{
  "processParameters": [
    {
      "TransactionJournal": {
        "ActivityDate": "2023-08-27T00:00:00Z",
        "ExternalTransactionNumber": "1",
        "InvoiceDate": "2023-08-23",
        "JournalTypeName": "Redemption",
        "MembershipNumber": "M1256",
        "TransactionAmount": "45.0",
        "CurrencyIsoCode":"USD",
        "Status":"Processed"
      },
      "PointsToDebit": 200.0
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
               "PointsDebited":200.0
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


-   [*Loyalty Management Help*: Create a Process Using Debit Points from Member Process Template](https://help.salesforce.com/s/articleView?id=sf.bapi_tasK-debit_points_process_template.htm)

