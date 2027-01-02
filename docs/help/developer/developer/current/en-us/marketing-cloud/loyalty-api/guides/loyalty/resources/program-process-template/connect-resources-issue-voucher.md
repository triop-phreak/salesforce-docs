---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e43be0b04811e6e25bcdc64d06bb8e8f5031120d83669fb96a9eb5636ce08aa
title: Issue a Voucher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-issue-voucher.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-issue-voucher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4c86cbca1024a3c0cdad76c8c3e5ddb75b9f1b9b2923dd280ef49a4b4b74dc7
products:
  - Loyalty Management
---

# Issue a Voucher

Issue a new voucher to a loyalty member.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/Issue Voucher
```

The request and response parameters vary depending on the input and output parameters configured for the _IssueVoucher_ process type in a Salesforce org.

## Sample JSON Request

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMxx00000000BJEAY",
         "VoucherCode":"15OFF",
         "VoucherFaceValue":15,
         "VoucherExpirationDate":"2022-07-13"
      }
   ]
}
```

Here's an example with a membership number:


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"003",
         "VoucherCode":"15OFF",
         "VoucherDiscountPercentage":20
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


-   [*Loyalty Management Help*: Create a Process Using Issue Voucher Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_issue_voucher_process_template_task.htm&type=5)

