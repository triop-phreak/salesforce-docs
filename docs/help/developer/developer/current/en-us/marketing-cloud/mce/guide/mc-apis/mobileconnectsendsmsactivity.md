---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 657118666dc9359a0f62c64ad010258ab4096a6b6cc8f08a28a87ade647cd1ae
title: MobileConnectSendSMSActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/mobileconnectsendsmsactivity.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/mobileconnectsendsmsactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e93419657379c70085239839bb567de9862e4c77381573b84be92d185bdc470a
products:
  - Marketing Cloud Engagement
---
# MobileConnectSendSMSActivity

Defines an activity used to send an SMS message in MobileConnect.

## Properties

| Name                  | Data Type                                      | Description                                                                                                  |
| --------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Defines which account owns the activity.                                                                     |
| `CorrelationID`       | String                                         | Identifies calls involved in a specific asynchronous process.                                                |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                               |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type.                                         |
| `Description`         | String                                         | Describes and provides information regarding the object.                                                     |
| `ID`                  | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                     |
| `InteractionObjectID` | String                                         | Returns associated ID for activities within the asynchronous process of the overall conversation or program. |
| `Keyword`             | String                                         | Keyword associated with activity.                                                                            |
| `ModifiedDate`        | DateTime                                       | The date and time when the object was last modified.                                                         |
| `Name`                | String                                         | Name of the object or property.                                                                              |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                              |
| `ObjectState`         | String                                         | Reserved for future use.                                                                                     |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                      |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.               |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by client and stored by system. This property is accessible only via API.  |
