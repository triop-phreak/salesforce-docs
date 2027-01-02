---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67cce5b0cca5666c8b7e1b0e33c4e06a5f2f7fe2fdc1f567930d026132a41c30
title: Configure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4e6083794ceaa77461730951cabfabba564e398634ab4c02ddc16260605ffad
products:
  - Marketing Cloud Engagement
---
# Configure

Use the `Configure` method to configure an account. This method accepts an array of objects to act upon and returns one result object for each object in the array.

## Parameters

| Name                   | Data Type                                      | Description                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Action`               | String                                         | Specifies an action to perform on one or many objects. Valid values include: Create, Update, or Delete. The number of subscriber attributes that you can create for your account is set when your account is configured. To create more subscriber attributes, contact Salesforce Customer Support.                                                                                                                          |
| `Configurations`       | Array of [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) objects     | A collection of account configurations.                                                                                                                                                                                                                                                                                                                                                                                      |
| `Options`              | [ConfigureOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configureoptions.md) object | Optionally specifies more processing options.                                                                                                                                                                                                                                                                                                                                                                                |
| `OverallStatus`        | String                                         | Specifies the overall status of the request. Valid values include:<ul><li>OK - All objects were successfully configured.</li><li>Has Error - When configuring multiple APIObject objects, this status means that some of the operations failed, while some succeeded.</li><li>Error - All configure operations failed during validation or processing.</li><li>MoreDataAvailable</li><li>UnsupportedAsyncOperation</li></ul> |
| `OverallStatusMessage` | String                                         | Specifies the overall status message of the request.                                                                                                                                                                                                                                                                                                                                                                         |
| `RequestID`            | String                                         | An identifier for the request.                                                                                                                                                                                                                                                                                                                                                                                               |

## Related Items

- [Create a Subscriber Attribute Using Configure Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_subscriber_attribute.md)
