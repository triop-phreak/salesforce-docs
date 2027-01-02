---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea7cb9518cc174ce4146e4f39a265d5804db3f7938704b10b3d74196e44b4971
title: Visit Planning Available Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_visit_planning_available_users_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_available_users_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be1d973413e830efdadc45b2ff86140b1820cb513b66d2823529b75ab45663d9
products:
  - Consumer Goods
---
# Visit Planning Available Users

Output representation of the ATMP-backed user and account assignments for visit planning.

## JSON Example

```
{
  "availableUsers": [
    {
      "userId": "005xx0000000001AAA",
      "userFields": {
        "User.Name": "Jane Rep"
      },
      "accountAssignments": [
        {
          "accountTeamMemberPeriodId": "a0Kxx0000000001AAA",
          "accountId": "001xx000003GadmAAC",
          "accountFields": {
            "Account.Name": "Corner Store #12"
          }
        }
      ]
    }
  ],
  "isTruncated": false,
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`availableUsers`|[Visit Planning Available User Details](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_available_user_details.md)[]|Specifies the list of users with their account assignments. It supports up to 2000 Account Team Member Period rows in total.|68.0|
|`isTruncated`|Boolean|Indicates whether results exceed 2,000 records.|68.0|
|`responseStatus`|String|Indicates whether the response status is SUCCESS or ERROR.|68.0|
|`responseMessage`|String|Contains the response message with details if applicable.|68.0|
