---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63b322b3166524533ba0f6eab6a210b3e535974a2d5f0d6289069b14ec94547c
title: Opt Out from a Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-unenroll-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unenroll-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f00bf3efb21f069ba1b2ca94a6e27162fdcceb31cd805656c924383db48fbba
products:
  - Loyalty Management
---

# Opt Out from a Promotion

Opt out a loyalty program member from an available promotion.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/Leave Promotion
```

The request and response parameters vary depending on the input and output parameters configured for the _OptOutPromotion_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a membership number and promotion name:


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"M1",
         "PromotionName":"Promo1"
      }
   ]
}
```

Here's an example with a member ID and promotion ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMRM0000004F152AE",
         "PromotionId":"1lpxx00000000CvAAI"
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
               "LoyaltyProgramMbrPromotionId":"1lpxx00000000CvAAI"
            }
         ]
      }
   },
   "simulationDetails":{
      
   },
   "status":true
}
```

