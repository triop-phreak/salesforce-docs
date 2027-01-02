---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7d9261e5f0c35b43489014276ce64a49452e121885bc6402bbdf0b0265a30e7
title: Update Member Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/program-process-template/connect-resources-update-member-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-update-member-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0844c9919186af1933f012a0a17d14ade16ce4f117af024b87f5cd007362e30
products:
  - Loyalty Management
---

# Update Member Details

Update personal and preference details of a member.

## Example URL


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/loyalty/programs/DemoProgram/program-processes/Update Member Details
```

The request and response parameters vary depending on the input and output parameters configured for the _UpdateMemberDetails_ process type in a Salesforce org.

## Sample JSON Request

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-connect-interchangeable-request-fields.md).

Here's an example with a member ID:


```nolang
{
   "processParameters":[
      {
         "MemberId":"0lMRM0000004G5h2AE",
         "MembershipNumber":"M1234",
         "Email":"adam.smith@nto.com",
         "EnrollmentDate":"2023-05-28",
         "LastName":"Smith"
      }
   ]
}
```

Here's an example with a current membership number:


```nolang
{
   "processParameters":[
      {
         "CurrentMembershipNumber":"M1234",
         "MembershipNumber":"M1234",
         "Email":"adam.smith@nto.com",
         "EnrollmentDate":"2023-05-28",
         "LastName":"Smith"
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
               "MemberId":"0lMRM0000004F102AE",
               "ContactId":"003RM0000088CugYAE",
               "TransactionJournalId":null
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


-   [*Loyalty Management Help*: Create a Process Using the Update Member Details Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_update_member_details.htm&type=5)

