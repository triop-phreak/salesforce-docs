---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4efdfb2910fb68457ffaf6480d33dd2bc9721d5d1b14f0925f9c5aca6108540
title: Migrate Global Value Providers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-gvps.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-gvps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e08e52f012862e780a1707293566b97e6210b85ab1825e4d7f459995f440fb8
products:
  - Salesforce Platform
---
# Migrate Global Value Providers

Migrate global value providers in an Aura component to scoped module imports in a Lightning web component.

| Aura            | Lightning Web Components                                                  | Description                                                                                      |
| --------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `$Browser`      | [`@salesforce/client/formFactor`](https://developer.salesforce.com/docs/platform/lwc/create/create-client-form-factor.md) | Returns information about the form factor of the hardware the browser is running on.             |
| `$ContentAsset` | [`@salesforce/contentAssetUrl`](https://developer.salesforce.com/docs/platform/lwc/create/create-content-assets.md)       | References images, stylesheets, and JavaScript used as asset files in your Lightning components. |
| `$Label`        | [`@salesforce/label`](https://developer.salesforce.com/docs/platform/lwc/create/create-labels.md)                         | Accesses labels stored outside your code.                                                        |
| `$Locale`       | [`@salesforce/i18n`](https://developer.salesforce.com/docs/platform/lwc/create/create-i18n.md)                            | Returns information about the current user’s preferred locale.                                   |
| `$Resource`     | [`@salesforce/resourceUrl`](https://developer.salesforce.com/docs/platform/lwc/create/create-resources.md)                | References images, stylesheets, and JavaScript code you’ve uploaded in static resources.         |

**See Also**

- [Access Static Resources, Labels, Internationalization Properties, User IDs, and Form Factors](https://developer.salesforce.com/docs/platform/lwc/create/create-global-value-providers.md)
