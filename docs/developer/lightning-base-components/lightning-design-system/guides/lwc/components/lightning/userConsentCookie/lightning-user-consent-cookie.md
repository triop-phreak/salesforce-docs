---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca3028d325866feeb5eaf73c7a2b4edc1817e8544e4d4b1add31089baf5dbaea
title: User Consent Cookie
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/userConsentCookie/lightning-user-consent-cookie.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-user-consent-cookie.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60a63a4ba763741e12577ec826a261ecd75e0d3b582944a787c6f42ad31c151
products:
  - Salesforce Platform
---
# User Consent Cookie

**`lightning/userConsentCookie`**

Manages cookie consent preferences on a component.

**For Use In**

Experience Builder Sites


**Develop**


The `lightning/userConsentCookie` module provides utility functions that enable you to incorporate the Cookie Consent mechanism in your components. This module abstracts all the cookie functions, such as fetching, reading, writing, and updating cookies. This component requires API version 53.0 or later.

## Understand How the `userConsentCookie` Module Works

To implement user-authorized cookie consent:

1. Enable cookie consent in Security & Privacy Settings. You can then provide users the option to allow Marketing, Preference, and Statistics cookies as well. If you don’t enable cookie consent, only Required cookies are allowed.
2. Import the `userConsentCookie` module in your cookie consent component JavaScript.
3. Add the ability for a user to consent to one or more specific cookie types (Required, Marketing, Preference, and Statistics) using HTML and JavaScript in your consent component.

Two Salesforce cookies (CookieConsentPolicy and CookieConsent) are used to put this scheme into place across your org. Client-side APIs enable you to check and set the cookie consent preferences that are persisted in the two Salesforce cookies.

## Understand How the `userConsentCookie` Cookies Interact

As mentioned above, Salesforce ePrivacy consent is managed through the interaction of two cookies, CookieConsentPolicy and CookieConsent.

- The CookieConsentPolicy cookie records whether consent is enabled. Consent is enabled by an admin in the Security & Privacy settings. See [Enable Cookie Consent in Security & Privacy](#enable-cookie-consent-in-security--privacy).

- The CookieConsent cookie records the user’s consent choices, and is used only when consent is enabled and reflected in the CookieConsentPolicy cookie. The CookieConsent cookie is set by way of ePrivacyCookie client-side functions through user choices. See [Manage Consent Options with ePrivacyCookieConsent Functions](#manage-consent-options-with-eprivacycookieconsent-functions).

## Enable Cookie Consent in Security & Privacy

An org administrator enables Cookie Consent from Settings in the Security & Privacy tab. Under _Site Cookie Usage_, turn on the _Allow only required cookies for this site_ toggle to restrict the consent to Required cookies only.

Turn on the toggle to enable consent for Required, Marketing, Preference, or Statistics cookies. Your code can then provide users with the ability to fine-tune consent for the cookie types they do and do not want to permit.

## Manage Consent Options with ePrivacyCookieConsent Functions

The ePrivacyCookieConsent component provides two JavaScript functions that enable you to manage user consent options:

- `isCategoryAllowedForCurrentConsent()` retrieves the user’s decision about a cookie category. See Check Consent With isCategoryAllowedForCurrentConsent() below.
- `setCookieConsent()` records the user’s consent. See [Set Preferences With `setCookieConsent()`](#set-preferences-with-setcookieconsent).

### Import the userConsentCookie Component Methods

To call the component's methods, you must import the `lightning/userConsentCookie` component inside your custom component. For example:

```javascript
import { setCookieConsent, isCategoryAllowedForCurrentConsent } from "lightning/userConsentCookie";
```

### Check Consent With isCategoryAllowedForCurrentConsent()

The `isCategoryAllowedForCurrentConsent` function enables you to check consent for a single cookie category. Specify the category you want to check consent for. Valid values are Required, Preference, Marketing, and Statistics.

```javascript
isCategoryAllowedForCurrentConsent(Name);
```

| Parameter | Type   | Description                           |
| --------- | ------ | ------------------------------------- |
| Name      | String | Cookie category to check consent for. |

To see this function called in context, see the **Example** section.

### Set Preferences With `setCookieConsent()`

This client-side method relies on the ConsentPreference JavaScript object, which contains the list of one or more cookie categories you want to grant or deny consent for.

```javascript
setCookieConsent(ConsentPreference);
```

| Parameter         | Type   | Description                               |
| ----------------- | ------ | ----------------------------------------- |
| ConsentPreference | object | Cookie categories to set preferences for. |

The ConsentPreference object structure is as follows:

```javascript
{
<<categoryName>> : boolean,
...
}
```

For example, if you wanted to grant consent for the Marketing category, but deny consent for the Preferences category, you would do something similar to the following:

```javascript
var consent = {
  Preferences: false,
  Marketing: true,
};

setCookieConsent(consent);
```

In this example, the “Statistics” category is not listed, so cookies of that type are denied consent by default.

To see this function called in context, see the **Example** section below.

### Example

This example shows a component that sets or clears the consent for four categories of cookie: Essential, Preferences, Marketing, and Statistics. Feel free to modify the UI, but don't change the defined categories, as these are standard categories used throughout the Salesforce application.

In the consent component’s JavaScript, the cookie consent methods are imported and used in the change handlers for input toggle components.

```javascript
import { LightningElement, track } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { isCategoryAllowedForCurrentConsent, setCookieConsent } from "lightning/userConsentCookie";

export default class CookieConsentToggleButton extends LightningElement {
  @track checkedEssential = true;
  @track checkedPreferences = isCategoryAllowedForCurrentConsent("Preferences");
  @track checkedMarketing = isCategoryAllowedForCurrentConsent("Marketing");
  @track checkedStatistics = isCategoryAllowedForCurrentConsent("Statistics");

  @track
  consent = {
    Preferences: this.checkedPreferences,
    Marketing: this.checkedMarketing,
    Statistics: this.checkedEssential,
  };

  changeToggleEssential(event) {
    console.log("Change toggle Essential triggered. Cannot be changed");
    this.checkedEssential = this.checkedEssential;
    this.showErrorToast();
  }

  changeTogglePreferences(event) {
    console.log("Change toggle Preference triggered");
    this.checkedPreferences = !this.checkedPreferences;
    console.log("Current setting for Preferences : " + this.checkedPreferences);
    this.setPreferences(this.checkedPreferences);
    console.log(JSON.parse(JSON.stringify(this.consent)));
    setCookieConsent(this.consent);
  }

  changeToggleMarketing(event) {
    console.log("Change toggle Marketing triggered");
    this.checkedMarketing = !this.checkedMarketing;
    console.log("Current setting for Marketing : " + this.checkedMarketing);
    this.setMarketing(this.checkedMarketing);
    console.log(JSON.parse(JSON.stringify(this.consent)));
    setCookieConsent(this.consent);
  }

  changeToggleStatistics(event) {
    console.log("Change toggle Statistics triggered");
    this.checkedStatistics = !this.checkedStatistics;
    console.log("Current setting for Statistics : " + this.checkedStatistics);
    this.setStatistics(this.checkedStatistics);
    console.log(JSON.parse(JSON.stringify(this.consent)));
    setCookieConsent(this.consent);
  }

  showErrorToast() {
    const evt = new ShowToastEvent({
      title: "Essential Cookies cannot be blocked",
      message: "These cookies are required for the app to function properly.",
      variant: "error",
      mode: "dismissable",
    });
    this.dispatchEvent(evt);
  }

  setPreferences(value) {
    this.consent.Preferences = value;
  }

  setMarketing(value) {
    this.consent.Marketing = value;
  }

  setStatistics(value) {
    this.consent.Statistics = value;
  }

  handleClickSetConsent() {
    console.log(JSON.parse(JSON.stringify(this.preferences)));
    setCookieConsent(this.consent);
  }
}
```

The component HTML template presents toggle inputs for the user to choose the types of cookies to accept and a button to set the consent value.


```html
<template>
    <lightning-card title="Consent Information" icon-name="custom:custom14">
    <div class="slds-m-around_medium">
        <div>
            <p>We use cookies to personalize contents and ads.
            Please accept/reject the categories below to set your consent.</p>
        </div>
        <br>
        <div>
            <h2><b>Essential</b></h2>
            <lightning-input
                data-id="toggleEssential" type="toggle"
                label="" checked={checkedEssential}
                onchange={changeToggleEssential} disabled=""
                message-toggle-active="" message-toggle-inactive=""
                read-only>
            </lightning-input> <br/>
            <h2><b>Preferences</b></h2>
            <lightning-input
                data-id="togglePreferences" type="toggle"
                label="" checked={checkedPreferences}
                onchange={changeTogglePreferences} message-toggle-active=""
                message-toggle-inactive="">
            </lightning-input> <br/>
            <h2><b>Marketing</b></h2>
            <lightning-input
                data-id="toggleMarketing" type="toggle"
                label="" checked={checkedMarketing}
                onchange={changeToggleMarketing} message-toggle-active=""
                message-toggle-inactive="" >
            </lightning-input> <br/>
            <h2><b>Statistics</b></h2>
            <lightning-input
                data-id="toggleStatistics" type="toggle"
                label="" checked={checkedStatistics}
                onchange={changeToggleStatistics}
                message-toggle-active="" message-toggle-inactive="" >
            </lightning-input> <br/>
        </div>
    </div>
    <div>
        <lightning-button
             class="slds-m-left_small nav-button"
             label="Set Consent"
             variant="brand"
             onclick={handleClickSetConsent}>
         </lightning-button>
     </div>
    </lightning-card>
</template>
```


## userConsentCookie Component Cookie Reference

### CookieConsentPolicy Cookie

The structure of CookieConsentPolicy value is:

SiteOptionValue:CookieConsentPermValue

with possible values of either "0:1" or "1:1".

The second bit (CookieConsentPermValue) in the cookie value is always enabled.

If the value is "0:1", only essential cookies will be enabled.
If the value is "1:1". cookies will be enabled and disabled based on the consent preferences of the customer.

### CookieConsent

The following table defines the fields of the CookieConsent cookie:

| Field             | Type    | Encoding                          | Purpose                                                                                           |
| ----------------- | ------- | --------------------------------- | ------------------------------------------------------------------------------------------------- |
| Cookie Version    | String  | n/a                               | Format Sensitivity                                                                                |
| Metadata Version  | String  | n/a                               | Metadata Sensitivity                                                                              |
| Timestamp         | String  | ISO_INSTANT: YYYY-mm-DDTHH:MM:ssZ | Consent Time Sensitivity                                                                          |
| Consent           | String  | Hexadecimal or plaintext          | Array or bit-vector of consent-per-classification                                                 |
| ReconsentRequired | boolean | integer                           | Notify the consent UI that re-consent is required, without dropping existing consent preferences. |

An example of this cookie would be:

`230.6.1:20.4.0:2021-08-03T06:21:44Z:1100:0`

In this example, the Consent field of 1100 indicates that Required and Preference cookies are permitted, but Marketing and Statistics cookies are not.

## Use the Client-Side APIs

### Set Preferences With `setCookieConsent()`

This client-side method relies on the ConsentPreference JavaScript object which contains the list of one or more cookie categories you want to grant or deny consent for.

| Parameter         | Type   | Description                               |
| ----------------- | ------ | ----------------------------------------- |
| ConsentPreference | object | Cookie categories to set preferences for. |

The `ConsentPreference` object structure is as follows:

```
{
	<<categoryName>> : boolean,
	...
}
```

For example, if you plan to grant consent for the `Marketing` category, but deny consent for the `Preferences` category, you would prepare this object:

```
{
	Marketing : true,
	Preferences : false
}
```

A complete example is as follows:

```
var consent = {
    "Preferences" : true,
    "Statistics" : true,
    "Marketing" : false
}

Sfdc.Cookie.setCookieConsent(consent);
```

### Check Consent With `isCategoryAllowedForCurrentConsent()`

To check consent with this simple call, specify the category you want to check consent for.

| Parameter | Type   | Description                           |
| --------- | ------ | ------------------------------------- |
| Name      | String | Cookie category to check consent for. |

```
isCategoryAllowedForCurrentConsent("Marketing");
```

This check returns the consent value for the specified category. See [Enable Cookie Consent in Security & Privacy](#enable-cookie-consent-in-security--privacy).

## See Also

- [_Salesforce Help_: Experience Cloud Cookies](https://help.salesforce.com/articleView?id=sf.networks_cookies.htm&type=5)
- [Configure a Component for Experience Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-community-builder)



**Specifications**



