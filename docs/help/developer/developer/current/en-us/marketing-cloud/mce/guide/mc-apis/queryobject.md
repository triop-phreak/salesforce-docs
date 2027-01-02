---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bf7b118b4b4a9717bc5d72aa9f366f7888360feb97c6fb796dd9aaceed07844
title: QueryObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/queryobject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/queryobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7429743d407bb4a5355a57567b46906ced978627b72cdc6a5ac363b89c102e8e
products:
  - Marketing Cloud Engagement
---
# QueryObject

An object that contains the content of a query.

## Properties

| Name         | Data Type                                      | Description                                                                                                                             |
| ------------ | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Objects`    | Array of [QueryObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/queryobject.md) objects | Specifies the query.                                                                                                                    |
| `ObjectType` | String                                         | Specifies whether the object is a List, Subscriber, Email, or other type of object.                                                     |
| `Properties` | ArrayOfString                                  | Specifies an array of property definitions available for an object type. You can retrieve allowed properties using the Describe method. |
