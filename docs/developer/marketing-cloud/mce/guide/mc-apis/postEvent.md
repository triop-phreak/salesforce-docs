---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20c297f3cad1f59447a8ea9175518154f29c5fc7e1423f0769b726ce394c3408
title: POST /interaction/v1/events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/postEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/postEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40bb541dc1952b2f5e7ca3fa75e0635275ef78873103e6fb3666179093cba295
products:
  - Marketing Cloud Engagement
---
# POST /interaction/v1/events

Insert subscribers into a journey synchronously.

## JSON Parameters

| Name                 | Type   | Description                                                                                                                                                                                                                                                          |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ContactKey`         | String | Required. The unique ID of a subscriber or a contact.                                                                                                                                                                                                                |
| `EventDefinitionKey` | String | Required. The unique ID of the journey entry event. You can find the `EventDefinitionKey` in Event Administration after the event is created and saved. This key is present for both standard and custom events. Don’t include a period in the `EventDefinitionKey`. |
| `Data`               | Object | Properties of the event. Required only if defined in a custom event or by the event.                                                                                                                                                                                 |

## Usage

To fire the entry event, send a POST request to the `/interaction/v1/events` endpoint. Include the contact key, the event definition key, and any additional data that’s required for the event. If the payload includes UTF-8 characters, include the `Content-Type: application/json; charset=UTF-8` header.

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /interaction/v1/events
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
{
  "ContactKey": "ID601",
  "EventDefinitionKey":"AcmeBank-AccountAccessed",
  "Data": {
    "accountNumber":"123456",
    "patronName":"John Smith"
  }
}
```

If there are no errors, the API returns an HTTP 201 response that includes the `eventInstanceId`.



```js
{
     "eventInstanceId": "d8875e00-7968-44d1-863f-ad7bb10667bb"
}
```

If the event definition key isn’t found, the API returns an HTTP 400 response.

```js
{
    "message": "EventDefinitionKey NAMED_KEY not found",
    "errorcode": 10000,
    "documentation": ""
}
```

The API also returns an HTTP 400 response if the contact isn’t active.

```js
{
    "message": "The contact status should be Active.",
    "errorcode": 30000,
    "documentation": ""
}
```



## See Also

- [Insert Contacts Asynchronously](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/enterContactsIntoJourneyInBatches.md)
