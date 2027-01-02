---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bdf885de0ac3d2c13c555ee44e10d356730bd8de142026584fb4cd5da286fc4
title: Locale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/locale_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/locale_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c475bca73b1f9e07ffe712aec70da2bae74a9f68107db053e49c162f3ec07e9
products:
  - Marketing Cloud Engagement
---
# Locale

An object that represents a specific locale. If both a locale ID and a locale name are given, the ID takes precedence.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `LocaleCode`        | String                                         | The name of the locale.                                                                                                 |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
