---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be23a6bec6e864a6c540a8063386e0c9dbfb951d4cb16e5000efef887534d1ff
title: DeliveryProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deliveryprofile.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deliveryprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 601e0a2a24d2a095318a35ea5a4f0150f297713db1c86e9e5b9ae3d86b3943a0
products:
  - Marketing Cloud Engagement
---
# DeliveryProfile

An object that contains information about a single delivery profile in an account, such as IP address, domain, header inclusion, and footer inclusion information.

## Properties

| Name                           | Data Type                                                                       | Description                                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`                       | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                                                  | Specifies the account ownership and context of an object.                                                                                                                         |
| `CorrelationID`                | String                                                                          | Identifies correlation of objects across several requests.                                                                                                                        |
| `CreatedDate`                  | DateTime                                                                        | The date and time when the object was created.                                                                                                                                    |
| `CustomerKey`                  | String                                                                          | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                         |
| `Description`                  | String                                                                          | Describes and provides information regarding the object.                                                                                                                          |
| `DomainType`                   | [DeliveryProfileDomainTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deliveryprofiledomaintypeenum.md)               | Defines the type of domain associated with a delivery profile or send definition. Valid values include DefaultDomain or CustomDomain.                                             |
| `FooterContentArea`            | [ContentArea](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apicontentarea.md)                                                | Defines footer content area to use as part of a delivery profile or send definition.                                                                                              |
| `FooterSalutationSource`       | [SalutationSourceEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/salutationsourceenum.md)                                 | Defines source of a footer salutation to use as part of a delivery profile or send definition. Valid values include:<ul><li>Default</li><li>ContentLibrary</li><li>None</li></ul> |
| `HeaderContentArea`            | [ContentArea](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apicontentarea.md)                                                | Defines content area to be used in the header of a delivery profile or a send definition.                                                                                         |
| `HeaderSalutationSource`       | [SalutationSourceEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/salutationsourceenum.md)                                 | Defines source of header salutation for a delivery profile or send definition. Valid values include:<ul><li>Default</li><li>ContentLibrary</li><li>None</li></ul>                 |
| `ID`                           | Int                                                                             | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                        |
| `ModifiedDate`                 | DateTime                                                                        | The date and time when the object was last modified.                                                                                                                              |
| `Name`                         | String                                                                          | Name of the object or property.                                                                                                                                                   |
| `ObjectID`                     | String                                                                          | System-controlled, read-only text string identifier for object.                                                                                                                   |
| `ObjectState`                  | String                                                                          | Not used.                                                                                                                                                                         |
| `Owner`                        | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                                        | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                           |
| `PartnerKey`                   | String                                                                          | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                    |
| `PartnerProperties`            | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects                                  | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                           |
| `PrivateDomain`                | [PrivateDomain](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privatedomain.md) object                                        | Defines private domain to use as part of a delivery profile or send definition.                                                                                                   |
| `PrivateDomainSet`             | [PrivateDomainSet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privatedomainset.md) object                                  | Contains information about the private domain set associated with a delivery profile.                                                                                             |
| `PrivateIP`                    | [PrivateIP](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privateip.md) object                                                | Contains information about the private IP address associated with a delivery profile.                                                                                             |
| `SMIMESignatureCertificate`    | [Certificate](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/certificate.md) object                                            | Contains information about SMIME certificate used to authenticate email.                                                                                                          |
| `SourceAddressType`            | [DeliveryProfileSourceAddressTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deliveryprofilesourceaddresstypeenum.md) | Indicates the source IP address type used with the delivery profile. Valid values include DefaultPrivateIPAddress and CustomPrivateIPAddress.                                     |
| `SubscriberLevelPrivateDomain` | Boolean                                                                         | Indicates the use of a subscriber level private domain.                                                                                                                           |

## Related Items

- [DeliveryProfileDomainTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deliveryprofiledomaintypeenum.md)
- [DeliveryProfileSourceAddressTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deliveryprofilesourceaddresstypeenum.md)
- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
