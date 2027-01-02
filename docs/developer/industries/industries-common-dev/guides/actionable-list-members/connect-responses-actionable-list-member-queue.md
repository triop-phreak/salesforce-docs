---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5d53e60c8024d5812f64624a17f38ad28b32610dcdeeb7ee8c8167fd17b2864
title: Actionable List Member Queue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-responses-actionable-list-member-queue.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-member-queue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdb6787318a441656e6bdf8b535495ba195de356c64c9f84574f8c824ebc7dab
products:
  - Industry Solutions
---

# Actionable List Member Queue

Output representation of the actionable list member queue details.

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
  ]
}
```

## Properties

| Property Name | Type   | Description                                               | Filter Group and Version | Available Version |
| ------------- | ------ | --------------------------------------------------------- | ------------------------ | ----------------- |
| `id`          | String | Queue ID associated with actionable list member object.   | Small, 59.0              | 59.0              |
| `name`        | String | Queue name associated with actionable list member object. | Small, 59.0              | 59.0              |
