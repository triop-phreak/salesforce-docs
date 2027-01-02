---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f958b4c9f23bfe42c7763b262caa1486a96e8e5bf46bbdaf30220a5967080c61
title: Formatted Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedName/aura-formatted-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21b38e77c0bad73eb19b8b4c5c833cef182cad3d3af8bfe1e7ace6f45ff1e68
products:
  - Salesforce Platform
---

# Formatted Name

**`lightning:formattedName`**

Displays a formatted name that can include a salutation and suffix. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-name`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-name.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedName` component displays formatted names in a given format and order. The locale set in the app's user preferences determines how names are formatted and the order they are presented.

This example displays "Mr. John Middleton Doe The 3rd Jo" based on the default English United States locale with the `long` format.

```html
<aura:component>
  <lightning:formattedName
    firstName="John"
    middleName="Middleton"
    lastName="Doe"
    informalName="Jo"
    suffix="The 3rd"
    salutation="Mr."
  />
</aura:component>
```

The `format` attribute determines the length of the name to be displayed.

| Format         | Description                                                                                        | Example                           |
| -------------- | -------------------------------------------------------------------------------------------------- | --------------------------------- |
| short          | Displays the first name and last name only.                                                        | John Doe                          |
| medium         | Displays the first name, middle name, and last name only.                                          | John Middleton Doe                |
| long (default) | Displays the name including salutation, first name, middle name, last name, suffix, informal name. | Mr. John Middleton Doe The 3rd Jo |

For more information on supported locales, see [Supported Locales](https://help.salesforce.com/articleView?id=admin_supported_locales.htm) in the Salesforce Help.

To create a form that takes in user input for names, you can use the `lightning:inputName` component, which displays a name compound field that supports user input for salutation, suffix, and so on.

## Using the Locale Information

In Lightning Experience, the `locale` value corresponds to the `Locale` field on the Language & Time Zone page in the [ user's personal settings ](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_lang_time_zone.htm).

By default, the org's locale setting determines the order of the name fields. If a user sets their personal locale setting, it overrides the org's locale setting.

For example, if you select "Japanese (Japan)" in the Locale field, `lightning:inputName` uses `ja-JP` as the locale.

To enable your component to override the user's personal locale setting, set the `locale` attribute. Specify any locale code from the list of [ Supported Number, Name, and Address Formats (ICU) ](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm).

```html
<aura:component>
  <lightning:formattedName
    firstName="John"
    middleName="Middleton"
    lastName="Doe"
    informalName="Jo"
    suffix="The 3rd"
    salutation="Mr."
    locale="fr-FR"
  />
</aura:component>
```

If you don't specify the `locale` attribute, `lightning:formattedName` defaults to the user's locale setting in the org.

If you pass in an invalid locale, the component uses `en-US`. The locale supports both hyphens and underscores, for example, `en-US` or `en_US`.



**Specifications**



