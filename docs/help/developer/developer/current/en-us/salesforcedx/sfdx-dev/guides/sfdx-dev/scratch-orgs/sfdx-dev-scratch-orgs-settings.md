---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd4497f4b9eb9abfc1b14a709b5db41d231ccaacd5180a818ba516544cc3b8ba
title: Scratch Org Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 447a22654e1f5d22e8861b4321990388248ad5ff0a768cc596625f500295c6fb
products:
  - Salesforce Platform
---

# Scratch Org Settings

Scratch org settings are the format for defining org preferences in the scratch org definition. Because you can use all Metadata API settings, they're the most comprehensive way to configure a scratch org. If a setting is supported in Metadata API, it's supported in scratch orgs. Settings provide you with fine-grained control because you can define values for all fields for a setting, rather than just enabling or disabling it.

For information on Metadata API settings and their supported fields, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) in _Metadata API Developer Guide_.

**important:** Although the Settings are upper camel case in the _Metadata API Developer Guide_, be sure to indicate them as lower camel case in the scratch org definition.

```nolang
{
  "orgName": "Acme",
  "edition": "Enterprise",
  "features": ["Communities", "ServiceCloud", "Chatbot"],
  "settings": {
      "communitiesSettings": {
          "enableNetworksEnabled": true
      },
      "lightningExperienceSettings": {
          "enableS1DesktopEnabled": true
      },
      "mobileSettings": {
          "enableS1EncryptedStoragePref2": true
      },
      "omniChannelSettings": {
          "enableOmniChannel": true
      },
      "caseSettings": {
          "systemUserEmail": "support@acme.com"
      }
  }
}
```

Here's an example of how to configure [SecuritySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_securitysettings.htm) in your scratch org. In this case, to define session timeout, you nest the field values.

```nolang
{
  "orgName": "Acme",
  "edition": "Enterprise",
  "features": [],
  "settings": {
       "mobileSettings": {
          "enableS1EncryptedStoragePref2": true
       },
      "securitySettings": {
          "sessionSettings":{
             "sessionTimeout": "TwelveHours"
          }
      }
  }
}
```

This example shows how to use [NameSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_namesettings.htm) to enable middle names and suffixes in your org for these person objects: Contact, Lead, Person Account, and User.

```nolang
{
  "orgName": "Acme",
  "edition": "Enterprise",
  "settings": {
      "mobileSettings": {
          "enableS1EncryptedStoragePref2": true
       },
       "nameSettings": {
          "enableMiddleName": true,
          "enableNameSuffix": true
      }
  }
}
```

This example shows how to use [CurrencySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_currencysettings.htm) to turn on multi-currency and set a corporate currency in your scratch org. After you turn on multi-currency, you can't turn it off. If you omit `corporateCurrency`, the corporate currency defaults to the org's locale currency. Available in API version 68.0 and later.

```nolang
{
  "orgName": "Acme",
  "edition": "Enterprise",
  "settings": {
      "currencySettings": {
          "enableMultiCurrency": true,
          "corporateCurrency": "USD"
      }
  }
}
```
