---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab9d7309ae59ed058d8d744eeb8161371e04e1f5303b7e5aaf9a5fd19c46bc78
title: Create Components for the Outlook and Gmail Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-app-builder-email-app-pane.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder-email-app-pane.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac386680a459ad0cce8f5d00ba5d301a929c52321e529d16cbf16b19593e5d8c
products:
  - Salesforce Platform
---
# Create Components for the Outlook and Gmail Integrations

Create custom Lightning web components that are available in Lightning App Builder to add to email application panes for the Outlook and Gmail integrations.

In the component’s configuration file, add the `lightning__Inbox` target and set `<isExposed>` to `true`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <isExposed>true</isExposed>
    <apiVersion>46.0</apiVersion>
    <targets>
        <target>lightning__Inbox</target>
    </targets>
    <description>Sample Email Application Pane</description>
</LightningComponentBundle>
```

The `lightning__Inbox` target adds properties to your component. Declare the properties in the component’s JavaScript file. This example declares the three properties that it uses in the template.

```javascript
// sampleEmailAppPane.js

import { LightningElement, api } from "lwc";

export default class SampleEmailAppPane extends LightningElement {
  @api messageBody;
  @api subject;
  @api people = { from: [], to: [] }; // Empty defaults prevent for:each errors before data loads
}
```

Access the properties in the component’s template.


```html
<!-- sampleEmailAppPane.html -->

<template>
  <div>Sample Email Application Pane</div>

  <template for:each={people.from} for:item="from">
    <div key={from.email}>{from.email}</div>
  </template>

  <template for:each={people.to} for:item="to">
    <div key={to.email}>{to.email}</div>
  </template>

  <div>{subject}</div>

  <div>{messageBody}</div>
</template>
```

**note:** Usually, to allow users to set a component’s property in Lightning App Builder, you must add the property to the component’s [configuration file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md). However, you don’t need to add a `lightning__Inbox` property to the component’s configuration file unless you want to set its default value.

## `dates`

Data Type: Object

The event’s date.

```javascript
dates: {
  start: 'value',
  end: 'value'
}
```

Supported Source: `event`

## `emails`

Data Type: Array

The email addresses of the recipients in a simple array. Use this property if you don’t care whether the address is in the To, From, or CC field, or what kind of an attendee the addressee is.

```javascript
["abc@salesforce.com", "def@salesforce.com"];
```

Supported Source: `email`, `event`

## `location`

Data Type: String

The location of the event.

Supported Source: `event`

## `messageBody`

Data Type: String

The message body of the email in plain text. HTML formatting isn't preserved.

Supported Source: `email`, `event`

## `mode`

Data Type: String

The access mode. Possible values: `'view'`, `'edit'`

Supported Source: `email`, `event`

## `people`

Data Type: Object

The recipients’ email addresses on the current email or event. The shape of the people attribute changes according to the value of the source attribute. When the `source` attribute is set to `email`, the `people` object contains these elements.

```javascript
{
  to: [
    {
      name: 'name',
      email: 'email'
    }
  ],
  cc: [
    {
      name: 'name',
      email: 'email'
    }
  ],
  from: [
    {
      name: 'senderName',
      email: 'senderEmail'
    }
  ]
}
```

When the `source` attribute is set to `event`, the `people` object contains these elements.

```javascript

{
  requiredAttendees: [
    {
      name: 'attendeeName',
      email: 'email'
    }
  ],
  optionalAttendees: [
    {
      name: 'optAttendeeName',
      email: 'email'
    }
  ],
  organizer: {
    name: 'organizerName',
    email: 'senderEmail'
  }
}
```

Supported Source: `email`, `event`

## `source`

Data Type: String

Possible values: `'email'`,`'event'`

Supported Source: `email`, `event`

## `subject`

Object Type: String

The subject of the email.

Supported Source: `email`, `event`

**note:** To ensure that a custom component appears correctly in an email application pane, enable it to adjust to variable widths. See [Make a Component Width-Aware](https://developer.salesforce.com/docs/platform/lwc/use/use-width-aware.md).

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [_Salesforce Help_: Customize the Outlook Integration Pane](https://help.salesforce.com/articleView?id=app_for_outlook_customize_mailapp_pane.htm&type=5)
- [Migrate Interfaces](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-interfaces.md)
- [`lightning\_\_Inbox` Target](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-inbox.html)
- [Salesforce Developers Blog: Lightning Web Components for Your Inbox](https://developer.salesforce.com/blogs/2021/09/lightning-web-components-for-your-inbox)
