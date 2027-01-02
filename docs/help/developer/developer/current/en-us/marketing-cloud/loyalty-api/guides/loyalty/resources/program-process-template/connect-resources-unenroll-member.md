---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2b56f7c8f848246905ddbc09fb91d6295194339a15b6b3ccad2ebb447b565a7
title: Unenroll a Member
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-unenroll-member.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-unenroll-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 409c7d65479c852520ec930166c5ec991e238492e9e6426ac0c8f9f07bfbd19a
products:
  - Loyalty Management
---

# Unenroll a Member

Unenroll a member from a loyalty program.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/unenroll Member
```

The request and response parameters vary depending on the input and output parameters configured for the _UnenrollMember_ process type in a Salesforce org.

## Sample JSON Requests

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
 {
   "processParameters":[
      {
         "MemberId":"0lMRM0000004G6f2AE"
      }
   ]
}
```

Here's an example with a membership number:


```nolang
{
   "processParameters":[
      {
         "CurrentMembershipNumber":"007"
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
               "MemberId":"0lMRM0000004F152AE"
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


-   [*Loyalty Management Help*: Create a Process Using Unenroll Member Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_unenroll_member.htm&type=5)

