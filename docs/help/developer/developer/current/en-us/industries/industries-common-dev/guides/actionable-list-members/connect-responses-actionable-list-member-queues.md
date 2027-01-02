---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efea57cb1e6f17037884d5832b85b0f7e45daa2f7a7081cc8a006cd248967af9
title: Actionable List Member Queues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-responses-actionable-list-member-queues.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-member-queues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01c2c25b494de4d9d2613cd7e42c6cbbb090f26e79d73b7bbf4ba846053c7ec
products:
  - Industry Solutions
---

# Actionable List Member Queues

Output representation of the fetch request of the queues that contain the actionable list member as a supported object.

## JSON Example



```nolang
{
  "queues": [
    {
      "name": "Queue1",
      "id": "1sgxx0000000001AAA"
    },
    {
      "name": "Queue2",
      "id": "1sgxx0000000001BAA"
    }
  ],
  "nextPageCursor": "0xxdr45",
  "status": {
    "code": 200,
    "message": "Fetched all Queues"
  }
}
```

## Properties

| Property Name    | Type                                                                                | Description                                                            | Filter Group and Version | Available Version |
| ---------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `nextPageCursor` | String                                                                              | Next page cursor of filtered actionable list member supporting queues. | Small, 59.0              | 59.0              |
| `queues`         | [Actionable List Member Queue](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-member-queue.md)[] | List of actionable lists assigned to the querying user.                | Small, 59.0              | 59.0              |
