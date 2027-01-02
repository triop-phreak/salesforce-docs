---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f98974c9f49cad6844ccf98015bc35da1db24ef6c46517dfc7461fafff5b2159
title: TrackingUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/trackinguser.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/trackinguser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ab399f62a7bc3fa27e99c240d3ba026c1cb994be196d881c558b764fde8dec7
products:
  - Marketing Cloud Engagement
---
# TrackingUser

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `EmployeeID`        | Int                                            | Specifies the account user ID allowed to view On-Your-Behalf tracking results.                                                            |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsActive`          | Boolean                                        | Specifies whether the object is active.                                                                                                   |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
