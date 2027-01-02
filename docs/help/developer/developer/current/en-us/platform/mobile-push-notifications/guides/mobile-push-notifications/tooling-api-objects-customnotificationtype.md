---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93ac109178791380b360ddbdab0cc856ae5a824c2876679e09215ba0ed5f6b07
title: CustomNotificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/tooling-api-objects-customnotificationtype.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/tooling-api-objects-customnotificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 751e79addf596aed2093ae1eaf76eacb5f5b8474654c7802f583446474ea5876
products:
  - Mobile App
---

# CustomNotificationType

Stores information about custom notification types. This object is available in API version 46.0 and later.

## Supported Calls

`create(), delete(), describeSObjects(), query(), retrieve(), update(), upsert()`

## Fields

| Field                 | Type                            | Properties                                                                              | Description                                                                                                                                                                                                               |
| --------------------- | ------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CustomNotifTypeName` | string                          | Create, Filter, Group, idLookup, Sort, Unique, Update                                   | Specifies a notification type name. The notification type name is unique within your organization. Maximum number of characters: 80.                                                                                      |
| `Description`         | textarea                        | Create, Filter, Group, Nillable, Sort, Update                                           | Specifies a general description of the notification type, which is displayed with the notification type name. Maximum number of characters: 255.                                                                          |
| `Desktop`             | boolean                         | Create, Defaulted on create, Filter, Group, Sort, Update                                | Indicates whether the desktop delivery channel is enabled (`true`) or not (`false`). The default value is `false`.                                                                                                        |
| `DeveloperName`       | string                          | Create, Filter, Group, Sort, Update                                                     | Specifies the API name of the notification type.                                                                                                                                                                          |
| `IsSlack`             | boolean                         | Reserved for future use.                                                                | Reserved for future use.                                                                                                                                                                                                  |
| `Language`            | picklist                        | Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update | Specifies the language of the custom notification type. The value for this field is the language value of the org.                                                                                                        |
| `ManageableState`     | ManageableState enumerated list | Filter, Group, Nillable, Restricted picklist, Sort                                      | Indicates the manageable state of the specified component that is contained in a package. Values are `beta`, `deleted`, `deprecated`, `deprecatedEditable`, `installed`, `installedEditable`, `released`, or `unmanaged`. |
| `MasterLabel`         | string                          | Create, Filter, Group, Sort, Update                                                     | Specifies the notification type label.                                                                                                                                                                                    |
| `Mobile`              | boolean                         | Create, Defaulted on create, Filter, Group, Sort, Update                                | Indicates whether the mobile delivery channel is enabled (`true`) or not (`false`). The default value is `false`.                                                                                                         |
| `NamespacePrefix`     | string                          | Filter, Group, Nillable, Sort                                                           | Specifies the namespace of the notification type, if installed with a managed package.                                                                                                                                    |

CustomNotificationType is exposed in Tooling API to user profiles with the View Setup and Configuration permission. To create and edit notification types, the Customize Application permission is required.
