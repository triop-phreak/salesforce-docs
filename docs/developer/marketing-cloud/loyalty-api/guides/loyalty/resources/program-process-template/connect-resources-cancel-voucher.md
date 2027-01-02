---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49df1150755f472c884e4996b7f0cc8102bdba4a7d376c930f0436095cc347d0
title: Cancel a Voucher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-cancel-voucher.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-cancel-voucher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c74561eff186a1eaf4990187df3a0af6119b54f87239c9681702703804628e8
products:
  - Loyalty Management
---

# Cancel a Voucher

Change the status of a voucher to canceled.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/cancel Voucher
```

The request and response parameters vary depending on the input and output parameters configured for the _CancelVoucher_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's a sample request with a member ID and voucher ID


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMxx00000000BJEAY",
         "VoucherId":"0kdxx000000000B245"
      }
   ]
}
```

Here's a sample request with a membership number and voucher code

**note:** If the voucher code isn’t unique, provide either a voucher ID or a number.


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"003",
         "VoucherCode":"15OFF"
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
               "VoucherId":"0kDRM0000004Ct22AE"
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


-   [*Loyalty Management Help*: Create a Process Using Cancel Voucher Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_cancel_voucher_process_template.htm&type=5)

