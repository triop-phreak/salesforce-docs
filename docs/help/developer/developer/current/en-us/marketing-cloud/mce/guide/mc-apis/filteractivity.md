---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88655b4956135ea189393b0c5202823425d2ed0cb35ddd2d61acba0e62fdd2d5
title: FilterActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/filteractivity.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filteractivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 608e17778fcf839064bb0a6bfc0301a17d8521faade84f7a904165b6d902e800
products:
  - Marketing Cloud Engagement
---
# FilterActivity

An object that applies the logic of a data filter to a subscriber to create a group of subscribers who satisfy the filter criteria.

- To create a FilterActivity where the SourceTypeID is the SubscriberList and SourceObjectID is the All Subs List Object ID, you need the Email | Subscribers | All Subscribers | View permission.
- To start a FilterActivity using the perform method, you need the Interactions | Activities | Filter | Start permission.

## Properties



| Name                  | Data Type                      | Description                                                                                                                                                                                                        |
| --------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `FilterActivityID`    | String                         | Specifies the ID of the filter activity.                                                                                                                                                                           |
| `FilterDefinitionID`  | String                         | Specifies the related filter definition ID for the filter activity.                                                                                                                                                |
| `DestinationObjectID` | String                         | Specifies the ID of the destination object for the filtered data.                                                                                                                                                  |
| `DestinationTypeID`   | Int                            | Specifies the type of destination object for the filtered data using one of the following values.<ul><li>SubscriberList = 1</li><li>DataExtension = 2</li><li>GroupWizard = 3</li><li>BehavioralData = 4</li></ul> |
| `SourceObjectID`      | String                         | Specifies the ID of the source object used to filter on.                                                                                                                                                           |
| `SourceTypeID`        | Int                            | Specifies the type of source object used to filter on using one of the following values.<ul><li>SubscriberList = 1</li><li>DataExtension = 2</li><li>GroupWizard = 3</li><li>BehavioralData = 4</li></ul>          |
| `OwnerID`             | String                         | Specifies the user ID that owns the filter activity.                                                                                                                                                               |
| `StatusID`            | String                         | Determines whether the filter activity is deleted. 1 means the filter activity wasn't deleted and is still active. 0 indicates it was deleted.                                                                     |
| `CreatedBy`           | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object | Specifies the user ID that created the filter activity.                                                                                                                                                            |
| `ModifiedBy`          | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object | Specifies the user ID that last modified the filter activity.                                                                                                                                                      |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Apply Filter to Subscriber List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apply_filteractivity.md)
