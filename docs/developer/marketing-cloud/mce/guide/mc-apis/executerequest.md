---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 796cc6f2fbaedc50a93d2ca2d9f7935bd6392ae12093c00af3dd445d104ff36b
title: ExecuteRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/executerequest.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/executerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 985da53f2a6098f3369d7135c648bfad824dbd9c7d97aff6e23ca9a9f65e5388
products:
  - Marketing Cloud Engagement
---
# ExecuteRequest

An object that contains the execute call for performing utility functions.

## Properties

| Name         | Data Type                                      | Description                                               |
| ------------ | ---------------------------------------------- | --------------------------------------------------------- |
| `Client`     | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object. |
| `Name`       | String                                         | Name of the object or property.                           |
| `Parameters` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Container for key value pairs of parameters for objects.  |

## Related Items

- [Retrieve the Email Folder Hierarchy](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_email_folder_hierarchy.md)
- [Unsubscribe and Log an UnsubEvent with a LogUnsubEvent Execute Call](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/unsubscribing_and_logging_an_unsubevent_with_a_logunsubevent_execute_call.md)
