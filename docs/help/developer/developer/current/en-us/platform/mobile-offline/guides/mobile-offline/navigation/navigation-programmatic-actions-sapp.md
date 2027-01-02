---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6cdf1dd0471ba03f9c96f4d4b531b785dc16c89c03f45436d9a11b5c206ff2
title: Navigation Actions in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/navigation/navigation-programmatic-actions-sapp.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-sapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dda47d45825974a382eb8d7a154ab18f6805a43aa0ca56c96a577aee7edfc5f
products:
  - Mobile App
---

# Navigation Actions in the Salesforce Mobile App

Use these supported programmatic navigation actions in your Lightning web components intended for use in Salesforce Mobile App Plus.

Each Salesforce mobile app implements support for the navigation service independently, which results in some differences in available navigation actions. The following PageReference types are supported by the LWC navigation service when used in the Salesforce Mobile App Plus mobile app.

- `standard__quickAction`
- `standard__webPage`

You can implement a surprising number of different navigation actions with these PageReference types. The following are examples of navigation actions, and the PageReference used to implement them.

## Navigate to a Quick Action

Create a navigation action that opens an LWC-based quick action.

```javascript
{
    "type": "standard__quickAction",
    "attributes": {
        "actionName": `objectApiName.actionApiName` },
        "state": {
            "recordId": "<recordId>",
            "objectApiName": "<objectApiName>"
    }
}
```

objectApiName.actionApiName represents the name of the quick action (actionApiName), and the sObject that it’s defined on (objectApiName). The `state` object provides a way to pass data into the target component. In this example, `recordID` and `objectApiName` are public properties defined in the objectApiName.actionApiName quick action’s JavaScript code.

## Open Salesforce Mobile App via Deep Link

Create a navigation action that leaves Mobile App Plus, and opens a specific page in the Salesforce mobile app.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": "salesforce1://sObject/001D000000Jwj9v/view"
    }
}
```

There’s a wide range of targets available for deep linking into the Salesforce Mobile app. See [Configure Deep Linking for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&type=5) in the Salesforce Help for available URL formats.

## Open the Field Service Mobile App via Deep Link

Create a navigation action that leaves Offline App Plus, and opens a specific page in the Field Service mobile app.

```javascript
{
    "type": "standard__webPage",
    "attributes": {
        "url": `com.salesforce.fieldservice://v1/sObject/${this.recordId}/details`
    }
}
```

There’s a wide range of targets available for deep linking into the Field Service mobile app. See [Deep Linking Schema for the Field Service Mobile App](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_deep_linking_schema.htm) in the _Field Service Developer Guide_ for available URL formats.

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

- [_Salesforce Help:_ Configure Deep Linking for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&type=5)
