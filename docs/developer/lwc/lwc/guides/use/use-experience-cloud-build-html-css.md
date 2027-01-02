---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dcc0d480eab5961bfca738eda3fbe9c08e326d09c680c94e747b1f132c64261
title: Build the UI for a Custom Property Editor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-build-html-css.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-build-html-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c357cf62a45f6e6b50a2e2f2f4877d2e3773c8ba1a85466dcb9d27124f2b456
products:
  - Salesforce Platform
---
# Build the UI for a Custom Property Editor

Unlike the component class, which requires you to follow the property editor contract, the HTML markup and CSS for a custom property editor don't require you to follow a contract. You can make the editor look and feel however you like. For example, assign the font, type size, and text color.

In the Custom Article component example, you want to create a custom property editor for `textAlignment` so that your Experience Builder users can select alignment from a button group. Here's how the HTML for this custom property editor can look.


```html
<template>
  <div>
    <lightning-button-group onclick={handleAlignmentClick}>
      <template for:each={buttons} for:item="button">
        <lightning-button-icon-stateful
          key={button.value}
          value={button.value}
          selected={button.selected}
          icon-name={button.icon}
        ></lightning-button-icon-stateful>
      </template>
    </lightning-button-group>
  </div>
</template>
```

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
- [The Property Editor Contract and Property Sheet](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-property-editor-contract.md)
- [General Guidelines for Creating a Custom Property Editor](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-general-guidelines.md)
