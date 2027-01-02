---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a50a0a6da855d49b374bcc5648b38764ac451aeef6a269d5b0885db8df2d253
title: Get Information About the Current Experience Builder Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-community-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-community-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87b0e6dd31d4cceb34938605bbc7aacad43d6b50f6182ca1aa76f222fcf42ee8
products:
  - Salesforce Platform
---
# Get Information About the Current Experience Builder Site

Import information about the current Experience Builder site from the `@salesforce/community` and `@salesforce/site` scoped modules.

**important:** If a component imports `@salesforce/community` or `@salesforce/site`, it can target only an Experience Builder page. You can’t use the component in any other Salesforce container. See [Configure a Component for Experience Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-community-builder.md).

An Experience Builder site is composed of a Network object that contains administration settings, such as email and membership configurations, and a Site object that contains domain and page setting information. Using the `@salesforce/community` module, you can retrieve the ID of the network part of the site, whereas the `@salesforce/site` module lets you retrieve the ID of the site part.

## `@salesforce/community`

Import the network ID and base path of the current Experience Builder site from `@salesforce/community`.

```javascript
import propertyName from "@salesforce/community/property";
```

- `property`—The supported properties are:

  - `Id`—The ID of the current site. For example, import the ID to pass as a parameter to an API.
  - `basePath`—The base path is the section of the site’s URL that comes after the domain. So if your site domain name is `UniversalTelco.force.com` and `myPartnerSite` was the URL value added when you created the site, the site's URL is `UniversalTelco.force.com/myPartnerSite/s`. In this case, `myPartnerSite/s` is the base path.

    For example, to build a link component that works across several sites, import the base path and use it to dynamically construct the full site URL.

- `propertyName`—A name that refers to the imported Experience Builder property.

This sample code calls an Apex controller that returns all the feed items for the current site.

```javascript
// miscGetCommunityId.js
import { LightningElement } from "lwc";
import Id from "@salesforce/community/Id";
import getFeedElementPageForCommunity from "@salesforce/apex/CommunityFeedController.getFeedElementPageForCommunity";

export default class CommunityFeedElementPage extends LightningElement {
  @wire(getFeedElementPageForCommunity, { networkId: "$Id" })
  feedElementPage;
}
```

The Apex controller takes a community ID to ensure that the feed result is scoped to that site.

```javascript
// CommunityFeedController.apex
public with sharing class CommunityFeedController {
    @AuraEnabled(cacheable=true)
    public static ConnectApi.FeedElementPage getFeedElementPageForCommunity(String networkId) {
    return ConnectApi.ChatterFeeds.getFeedElementsFromFeed(networkId, ConnectApi.FeedType.UserProfile,
        'me', 3, ConnectApi.FeedDensity.FewerUpdates, null, null,
        ConnectApi.FeedSortOrder.LastModifiedDateDesc, ConnectApi.FeedFilter.CommunityScoped);
    }
}
```

## `@salesforce/site`

Import the site ID and the list of active languages of the current Experience Builder site from `@salesforce/site`.

```javascript
import propertyName from "@salesforce/site/property";
```

- `property`—The supported properties are:

  - `Id`—The ID of the current site. For example, import the ID to pass as a parameter to an API.
  - `activeLanguages`—The list of active languages in your Experience Builder site includes metadata on the default site language and all other active languages. You can configure a site’s languages in Experience Builder in **Settings** | **Languages**. Inactive languages are excluded from the list. The return value is an array of language objects, where each object includes the language’s label and the code, such as en-US. The array is sorted alphabetically by the label.

- `propertyName`—A name that refers to the imported Experience Builder property.

This sample code uses `activeLanguages` in a language selector component.

```javascript
// languagePicker.js
// Sample data: [{ code: 'en-US', label: 'English (US)' },{ code: 'fr', label: 'Françias' }]
import activeLanguages from "@salesforce/site/activeLanguages";

import { LightningElement } from "lwc";
import currentLanguage from "@salesforce/i18n/lang";
import basePath from "@salesforce/community/basePath";

export default class LanguagePicker extends LightningElement {
  get options() {
    return activeLanguages.map((x) => ({ value: x.code, ...x }));
  }

  get currentValue() {
    return currentLanguage;
  }

  handleLanguageSelect(evt) {
    const selectedLanguageCode = evt.detail.value;
    // locale is in base path and needs to be replaced with new locale
    const newBasePath = this.updateLocaleInBasePath(
      basepath,
      currentLanguage,
      selectedLanguageCode,
    );

    const currentUrl = window.location.pathname;
    if (currentUrl) {
      const restOfUrl = currentUrl.substring(basepath.length);
      window.location.href = window.location.origin + newBasePath + restOfUrl;
    } else {
      // WARNING: this is a current limitation of Lightning Locker in LWR sites
      // Locker must be disabled to reference the global window object
      console.warn(
        "Lightning Locker must be disabled for this language picker component to redirect",
      );
    }
  }

  updateLocaleInBasePath(path, oldLocale, newLocale) {
    if (path.endsWith("/" + oldLocale)) {
      // replace with new locale
      return path.replace(new RegExp("/" + oldLocale + "$"), "/" + newLocale);
    } else {
      // since the default locale is not present in the base path,
      // append the new locale
      return path + "/" + newLocale;
    }
  }
}
```

The component displays a dropdown language picker using [`lightning-combobox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-combobox).


```html
<!-- languagePicker.html -->
<template>
    <lightning-combobox
        options={options}
        value={currentValue}
        onchange={handleLanguageSelect}
    ></lightning-combobox>
</template>
```

**See Also**

- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
- [_Salesforce Help_: Experience Builder Overview](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5)
