---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34fe21622ace0594ceee3db6a3e00ba7ad73f6c4e049b89f792566d4d922b3ad
title: Campaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/campaign.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/campaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06fd0d99968a26c61d8fc896d9fd8bfec58743f1321962d9689984b4fe8b80b4
products:
  - Marketing Cloud Engagement
---
# Campaign

Contains metadata related to a campaign.

## Properties

| Name                  | Data Type                                      | Description                                                                                                             |
| --------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`       | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Description`         | String                                         | Describes and provides information regarding the object.                                                                |
| `ID`                  | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `InteractionObjectID` | String                                         | Returns associated ID for activities within the process of the overall conversation or program.                         |
| `Keyword`             | String                                         | Not used.                                                                                                               |
| `ModifiedDate`        | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`                | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`         | String                                         | Not used.                                                                                                               |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Automation endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_automation_studio_automations)
- [Journey endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction)
- [Transactional Email endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_email)
- [Transactional Push endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_push)
- [Transactional OTT (WhatsApp) endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_ott)
- [Transactional SMS endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_sms)
