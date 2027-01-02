---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a241b7d2a8cf19af01ea0afd79f50eb5e672c0151b1cecc11b80ae7f4b03afbd
title: ResourceSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/resourcespecification.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/resourcespecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3746b01b8a413bee21f31c0fab0ccaadd62a912f0ee62c8615aa106952a3536e
products:
  - Marketing Cloud Engagement
---
# ResourceSpecification

Specifies the initial location for a new asset in a Portfolio. The specified location can be a publicly accessible web location or an enhanced FTP location. If you use an enhanced FTP location, use the syntax below to specify the location of your asset: `File://ETFTP/Import/image1.jpg`

**note:** This object is associated with resources in a classic content portfolio.

Marketing Cloud Engagement now uses Content Builder to manage content. To interact with Content Builder programmatically, use the [Asset endpoints in the REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets).

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Authentication`    | [Authentication](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authentication.md) object     | Not used.                                                                                                                                 |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `URN`               | String                                         | Specifies the Uniform Resource Name (URN) for the object, such as a file reference or URL.                                                |

## Related Items

[Create a Portfolio Item](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_portfolio_object_via_the_web_service_api.md)
