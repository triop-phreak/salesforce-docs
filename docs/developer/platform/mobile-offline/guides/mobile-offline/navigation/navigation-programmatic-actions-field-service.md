---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e18c50cd035e8cdbd96ff6caeb1770105bb2d2ae042c586dfd7a10ef01f36ca7
title: Navigation Actions in the Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/navigation/navigation-programmatic-actions-field-service.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-field-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d482ac76deb4d1c5ca85292dfbddde9c4fe16d20e34f5f6afdd00b30ca82b99c
products:
  - Mobile App
---

# Navigation Actions in the Field Service Mobile App

Use these supported programmatic navigation actions in your Lightning web components intended for use in the Field Service Mobile app.

Each Salesforce mobile app implements support for the navigation service independently, which results in some differences in available navigation actions. The following PageReference types are supported by the LWC navigation service when used in the Field Service Mobile app.

- `standard__webPage`

You can implement a surprising number of different navigation actions with this PageReference type. The following are examples of navigation actions, and the PageReference used to implement them.

## Navigate from LWC to a Native Screen via Deep Link

Create a navigation action that moves from a LWC to a screen native to the Field Service mobile app.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": `com.salesforce.fieldservice://v1/sObject/${this.recordId}/details`
    }
}
```

There’s a wide range of targets available for deep linking into the Field Service mobile app. See [Deep Linking Schema for the Field Service Mobile App](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_deep_linking_schema.htm) in the _Field Service Developer Guide_ for available URL formats.

## Navigate to a Quick Action via Deep Link

Create a navigation action that opens a quick action, including quick actions built with LWCs.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": `com.salesforce.fieldservice://v1/sObject/${this.recordId}/quickaction/<api_name>`
    }
}
```

## Open Salesforce Mobile App via Deep Link

Create a navigation action that leaves the Field Service mobile app, and opens a specific page in the Salesforce mobile app.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "salesforce1://sObject/WorkOrder/home"
    }
}
```

See [Configure Deep Linking for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&type=5) for available URL formats.

## Open Web Page

Create a navigation action that opens a screen that displays an external web page.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "https://salesforce.com"
    }
}
```

## Open Email App

Create a navigation action that opens the device’s native email client and pre-fills the addressee and subject lines.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "mailto:help@AcmeSupport.com?subject=Help with Asset"
    }
}
```

## Open Phone App

Create a navigation action that opens the device’s native phone app, and dials a phone number.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "tel:123-456-7890"
    }
}
```

## Open Message App

Create a navigation action that opens the device’s native SMS or message app, and pre-fills the recipient phone number.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "sms:12345678"
    }
}
```

**See Also**

- [_Field Service Developer Guide:_ Deep Linking Schema for the Field Service Mobile App](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_deep_linking_schema.htm)
