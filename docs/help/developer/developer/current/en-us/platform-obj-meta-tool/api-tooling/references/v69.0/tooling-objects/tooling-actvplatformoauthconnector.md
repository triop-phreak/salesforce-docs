---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4da84c45f9607fd0f992df6bee0550dfc3e6028d56be4c471a8e69909bf50f3
title: ActvPlatformOAuthConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-actvplatformoauthconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-actvplatformoauthconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3590c4adfeef6723ed6dacf3de891e770d2c0ba4be70a2e5d04ea2e2cd6316c6
products:
  - Salesforce Platform
---
# ActvPlatformOAuthConnector

## Version

Introduced in API version 56.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the Activation Platform OAuth Connector object.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 56.0
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:
- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can't end with an underscore
- Can't contain two consecutive underscore characters.
Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the Activation Platform OAuth Connector.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Label for the Activation Platform OAuth Connector. In the UI, this field is MasterLabel.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 56.0
- **Description:** Activation Platform OAuth Connector metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### OauthProvider

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Possible values:**
  - **GOOGLE** — GOOGLE
  - **FACEBOOK** — FACEBOOK
  - **AMAZON** — AMAZON
  - **LINKEDIN** — LINKEDIN
  - **LINKEDIN_CAPI** — LINKEDIN_CAPI
  - **SNAPCHAT** — SNAPCHAT
  - **SNAPCHAT_CAPI** — SNAPCHAT_CAPI
  - **DV360** — DV360
  - **META_CAPI** — META_CAPI
  - **GAM** — GAM
  - **TIKTOK** — TIKTOK
  - **TIKTOK_CAPI** — TIKTOK_CAPI
  - **PINTEREST** — PINTEREST
  - **PINTEREST_CAPI** — PINTEREST_CAPI
  - **REDDIT** — REDDIT
  - **GOOGLE_ADS_CAPI** — GOOGLE_ADS_CAPI
  - **LY_CORP** — LY_CORP
  - **OPENAI_CAPI** — OPENAI_CAPI
  - **MARKETO** — MARKETO

### OauthUrl

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

