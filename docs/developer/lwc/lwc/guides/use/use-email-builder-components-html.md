---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1f8b5d776696a77f33246662cdf37e352d20cc9fe7f43f1d758a690255c0a8a
title: Add Custom HTML To a Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-email-builder-components-html.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-email-builder-components-html.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f2e4c38e7cb785fa0e58d5ae33992c463b698ae8c88c9cfbd816a95046f4b6c
products:
  - Salesforce Platform
---
# Add Custom HTML To a Component

You can add custom HTML to your components for use in the email content builder.

Specify a special attribute and value in the template markup to the element to be in the innerHTML container: `ishtmlcontainer="true"`.

In your template, attach the attribute and value `ishtmlcontainer="true"` to where you want to specify an innerHTML container.


```html
<template>
  <div ishtmlcontainer="true" lwc:dom="manual"></div>
</template>
```

In your JavaScript file, create a setter and getter for your `htmlValue` attribute. Leave them empty for now.

```javascript
@api
set htmlValue(value) {

}

get htmlValue() {

}

```

Add a `renderedCallback()` method in which you create an instance variable to hold a reference to the elements holding the innerHTML property (referred to as `attachmentPoint`). On that element’s innerHTML property, assign it the value of the property you just created.

```javascript
renderedCallback() {
    this.attachmentPoint = this.template.querySelector('div[ishtmlcontainer=true]');
    this.attachmentPoint.innerHTML = this.htmlValue;
}

```

In the setter, add a check for the assignment of the instance variable you created. Assign the new value to the instance variable’s innerHTML attribute and assign the value to a non-public property. In the getter, return the value of the non-public property.

```javascript
import { LightningElement, api } from "lwc";

export default class CustomInner extends LightningElement {
  @api
  set htmlValue(value) {
    if (this.attachmentPoint) {
      this.attachmentPoint.innerHTML = value;
    }
    this._htmlValue = value;
  }

  get htmlValue() {
    return this._htmlValue;
  }

  renderedCallback() {
    this.attachmentPoint = this.template.querySelector("div[ishtmlcontainer=true]");
    this.attachmentPoint.innerHTML = this.htmlValue;
  }
}
```

Define default values and other properties of the property in the `.js-meta.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="CustomInner">
    <apiVersion>53.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Custom Inner HTML</masterLabel>
    <description>Display HTML-enhanced text</description>
    <targets>
        <target>lightningStatic__Email</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightningStatic__Email">
            <property name="htmlValue" type="String" required="true" default="YOUR CUSTOM INNER HTML HERE"/>
            ...
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>

```

**See Also**

- [renderedCallback()](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-rendered.md)
- [Configure a Component for the Email Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-email-builder-component-steps.md)
