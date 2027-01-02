---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7833eaa6292418253bea2c44b8988877f3422c5c5bedbbe74f2c732089644ce
title: "Example: Create and Schedule Custom Recommendations with Audiences"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickreference_create_custom_rec.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_create_custom_rec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ecd02751d7484a1a18b0c417a29c0a8f543d6ac2051eb9310f453a667ca18f3
products:
  - Salesforce Platform
---
# Example: Create and Schedule Custom Recommendations with Audiences

This example creates and schedules a custom recommendation with audiences.

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

These recommendations appear by default on the Customer Service template. They appear on the home and question detail pages and in the feed in Salesforce mobile web. They also appear anywhere community managers add recommendations using Experience Builder in the Customer Service template.

So that users don’t see the same recommendations all the time, Salesforce periodically removes and brings back custom recommendations that haven’t been accepted or dismissed.

## Step 1: Define the Custom Recommendation

### Resource

[`/connect/communities/{communityId}/recommendation-definitions`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources)

### HTTP method

POST

### Request body

Custom Recommendation Definition Input

### Request body example

```
{
   "name":"Corporate Training Project",
   "title":"Want to learn more about the Corporate Training Project?",
   "explanation":"Click this link to learn more!",
   "actionUrl":"https://www.example.com",
   "actionUrlName":"Launch"
}
```

### Response body

Custom Recommendation Definition

## Step 2: Add an Image to the Custom Recommendation

This example adds an image file that has been uploaded to Salesforce. To upload a new image file, see [Uploading Binary Files](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.md#cc_upload_binary_files).

### Resource

[`/connect/recommendation-definitions/{recommendationDefinitionId}/photo`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources)

Use the `recommendationDefinitionId` returned in the Recommendation Definition response body in Step 1.

### HTTP method

PUT

### Request body

Photo Input

### Request body example

```
{
   "cropSize" : "120",
   "cropX" : "0",
   "cropY" : "0",
   "fileId" : "069D00000001IOh"
}
```

### Response body

Photo

## Step 3: Create a Recommendation Audience

### Resource

[`/connect/communities/{communityId}/recommendation-audiences`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources)

### HTTP method

POST

### Request body

Custom Recommendation Audience Input

### Request body example

```
{
   "name" : "Custom App Users"
}
```

### Response body

Custom Recommendation Audience

## Step 4: Add Members to the Recommendation Audience

### Resource

[`/connect/communities/{communityId}/recommendation-audiences/{recommendationAudienceId}`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources)

Use the `recommendationAudienceId` returned in the Recommendation Audience response body in Step 3.

### HTTP method

PATCH

### Request body

Custom Recommendation Audience Input

In this example, this Recommendation Audience Input request body includes a `criteria` property that is a Custom List Audience Criteria Input request body. The Custom List Audience Criteria Input request body includes a `members` property that is a User ID Collection Input request body.

### Request body example

```
{
   "criteria" : {
      "memberOperationType" : "Add",
      "members" : {
         "userIds" : [
            "005B0000000Ge16",
            "005D0000001GpHp"
            ]
         },
      "type" : "CustomList"
   }
}
```

### Response body

Custom Recommendation Audience

## Step 5: Schedule the Custom Recommendation with the Audience

### Resource

[`/connect/communities/{communityId}/scheduled-recommendations`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources)

### HTTP method

POST

### Request body

Scheduled Custom Recommendation Input

### Request body example

```
{
   "recommendationDefinitionId" : "0RDD00000004CEhOAM",
   "recommendationAudienceId":"02JD00000008SfdMAE"
}
```

### Response body

Scheduled Custom Recommendation
