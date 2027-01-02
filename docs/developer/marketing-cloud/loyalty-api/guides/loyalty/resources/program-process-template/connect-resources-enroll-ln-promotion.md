---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2af798c67374a6ed48e06b216cd22d06551bfa85ad6221610f57a7bbb8089c61
title: Enroll for Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-enroll-ln-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-enroll-ln-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfd437ec0cfe4453221b125705f5fba86184398e22e9cfab05dde0dde267d273
products:
  - Loyalty Management
---

# Enroll for Promotions

Enroll a loyalty member to a promotion.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/Enroll Promotion
```

The request and response parameters vary depending on the input and output parameters configured for the _EnrollInPromotion_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID and promotion ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMxx00000000BJEAY",
         "PromotionId":"0c8xx00000000BJEAY"
      }
   ]
}
```

Here's an example with a membership number and promotion name:


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"M1234",
         "PromotionName":"Flat20"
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
               "MemberId":"0lMRM0000004GBn2AM",
               "LoyaltyProgramMbrPromotionId":"1lpRM0000004CEmYAM"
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


-   [*Loyalty Management Help*: Create a Process Using Enroll in Promotion Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_enroll_in_promotion_process_template.htm&type=5)

