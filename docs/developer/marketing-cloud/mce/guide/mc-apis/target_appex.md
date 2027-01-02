---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 073ce987e22b424520f7a135b97484c361e9d532ae89fdd40be302968e72e4bb
title: Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/target_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/target_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e16d75f0605fedc4cc2aaeac0fd8f4338205ba2896675bcd8736bd8aad3fcbf
products:
  - Marketing Cloud Engagement
---
# Target

Represents one or more Salesforce campaigns or reports associated with a Salesforce send.

### Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Filters`           | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Definition.                                                                                                             |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectType`        | ObjectTypes                                    | Defines type of object.                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
