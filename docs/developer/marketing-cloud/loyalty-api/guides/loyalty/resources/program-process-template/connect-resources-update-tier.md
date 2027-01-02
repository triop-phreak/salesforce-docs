---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12fcbf18dd1e054fbee41bc3d066e27aee7b41b86ce5d74270bb7cd0483227e0
title: Update Member Tier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-update-tier.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e6ec479e09afaa4d07e01227606ca417bd84a2cd4ca13f9ea463fbb89c932c
products:
  - Loyalty Management
---

# Update Member Tier

Upgrade or downgrade tier for a loyalty member.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/update Tier
```

The request and response parameters vary depending on the input and output parameters configured for the _TierProcessing_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMRM0000004GBs2AM",
         "NewTier":"Gold",
         "ReasonForChange":"update tier"
      }
   ]
}
```

Here's an example with a membership number:


```nolang
{
   "processParameters":[
      {
         "MembershipNumber":"M2_Chloe_Sun",
         "NewTier":"Gold",
         "ReasonForChange":"update tier"
      }
   ]
}
```

## Sample JSON Response


```nolang
{
   "message":null,
   "outputParameters":{
      "results":[
         {
            "CurrentTier":"Gold",
            "TierExpirationDate":"2023-10-31",
            "PreviousTier":"Silver",
            "EffectiveDate":"2023-09-07"
         }
      ]
   },
   "simulationDetails":{
      
   },
   "status":true
}
```

**See Also**  


-   [*Loyalty Management Help*: Create a Process Using the Change Member Tier Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_change_member_tier_process_template.htm&type=5)

