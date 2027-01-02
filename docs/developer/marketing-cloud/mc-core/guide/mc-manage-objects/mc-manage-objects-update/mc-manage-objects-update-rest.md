---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4e6d51691a1f9b129a8eb60f759b0032c393eb5a7d74c338a3d5f9205047e55
title: Update Contact Records Using REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-objects/mc-manage-objects-update/mc-manage-objects-update-rest.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-objects-update-rest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1535f980d40acdc570cc6d70cbc862db22e65be8358d64c4074d416ca11cfbe5
products:
  - Marketing Cloud Next
---
# Update Contact Records Using REST API

You can update records using the [sObjects rows](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_retrieve_patch.htm) endpoints in REST API.

## Record Types

You can use REST API to update the record types shown in this table.

| Record Type     | API Name   |
| --------------- | ---------- |
| Contact records | `Contact`  |
| Campaigns       | `Campaign` |

## Prerequisite

Before you send a request to REST API, obtain a bearer token. For more information, see [Connect to REST-based APIs](https://developer.salesforce.com/docs/marketing/mc-connect-apis/mc-connect-apis-rest.md).

## Send the Request

To update a record, send a PATCH request to the `/data/{apiVersion}/sobjects/OBJECT_API_NAME/RECORD_ID` endpoint. Replace `OBJECT_API_NAME` with the API name of the type of object that you want to update, and replace `RECORD_ID` with the unique ID of the record to update. To find IDs for the records that you want to update, [run a query](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-objects-query/mc-manage-objects-query.md).

The body of the request is a JSON object that contains the information that you want to update for the object. This example changes the value of the `MobilePhone` property for a contact.

```
PATCH /services/data/{apiVersion}/sobjects/contact/RECORD_ID HTTP/1.1
Host: YOUR_SUBDOMAIN.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
	"MobilePhone": "+61491570006"
}
```

The field names that you specify in the request body must exactly match the field names in the target object. You can retrieve a list of field names and relationships by issuing a GET call to the `/services/data/{apiVersion}/sobjects/OBJECT_API_NAME/describe` endpoint. Alternatively, you can view a list of fields and relationships in the Object Explorer on the Setup page of the Salesforce web app.

Fields that are already present in the record but not specified in the request are unchanged. If a field in the request body doesn’t exist in the target object, the request fails with an error.

If the request is successful, the response contains a JSON object with a complete list of fields and values for the updated record.

For more information and code examples, see [updateContact](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-contacts?meta=updateContact).
