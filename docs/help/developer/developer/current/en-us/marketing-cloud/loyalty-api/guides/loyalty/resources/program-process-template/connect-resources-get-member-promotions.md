---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 303d29c1d42a2a696a9bd565c8caccc51f39239395a8e247f2eaf9d7d3fee6d4
title: Get Member Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-get-member-promotions.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-get-member-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eba87a3fda3080393489aa406bc666731f8af813b2d82fe789d9a52405ffb425
products:
  - Loyalty Management
---

# Get Member Promotions

View all eligible promotions of a loyalty member.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/View Promotions
```

The request and response parameters vary depending on the input and output parameters configured for the _GetMemberPromotions_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMRM0000004G5h2AE"
      }
   ]
}
```

Here's an example with a membership number:


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"M1234"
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
               "promotionEnrollmentRqr":false,
               "loyaltyPromotionType":"STANDARD",
               "memberEligibilityCategory":"Eligible",
               "promotionName":"doc_promo_1",
               "promotionId":"0c8RM0000004DnXYAU",
               "startDate":"2022-09-01"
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


-   [*Loyalty Management Help*: Create a Process Using Get Member Promotions Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_get_member_promotions_process_template.htm&type=5)

