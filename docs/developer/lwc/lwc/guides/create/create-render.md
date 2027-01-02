---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76f0c620ad7932f8674b9cf5272b763492665791c823ff942376257141bd9a4d
title: Render Multiple Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-render.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-render.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c2fd4c7322d63af45e194d733a46bd0f66b0203ed7c55df47ed787fe6efedee
products:
  - Salesforce Platform
---
# Render Multiple Templates

You may want to render a component with more than one look and feel, but not want to mix the HTML in one file. For example, one version of the component is plain, and another version displays an image and extra text. In this case, you can import multiple HTML templates and write business logic that renders them conditionally. This pattern is similar to the code splitting used in some JavaScript frameworks.

**note:** Although it’s possible for a component to render multiple templates, we recommend using the `lwc:if|elseif|else` directives to [render nested templates conditionally](https://developer.salesforce.com/docs/platform/lwc/guide/create-conditional.md) instead.

Create multiple HTML files in the component bundle. Import them all and add a condition in the `render()` method to return the correct template depending on the component’s state. The returned value from the `render()` method must be a template reference, which is the imported default export from an HTML file.

In this example, the template references are `templateOne` and `templateTwo`.

```javascript
// miscMultipleTemplates.js

import { LightningElement } from "lwc";
import templateOne from "./templateOne.html";
import templateTwo from "./templateTwo.html";

export default class MiscMultipleTemplates extends LightningElement {
  showTemplateOne = true;

  render() {
    return this.showTemplateOne ? templateOne : templateTwo;
  }

  switchTemplate() {
    this.showTemplateOne = !this.showTemplateOne;
  }
}
```


```html
<!-- templateOne.html -->
<template>
  <lightning-card title="Template One">
    <div>This is template one.</div>
    <p class="margin-vertical-small">
      <lightning-button label="Switch Templates" onclick={switchTemplate}> </lightning-button>
    </p>
  </lightning-card>
</template>
```


```html
<!-- templateTwo.html -->
<template>
  <lightning-card title="Template Two">
    <div>This is template two.</div>
    <p class="margin-vertical-small">
      <lightning-button label="Switch Templates" onclick={switchTemplate}> </lightning-button>
    </p>
  </lightning-card>
</template>
```

To reference CSS from an extra template, the CSS filename must match the filename of the extra template. For example, `templateTwo.html` can reference CSS only from `templateTwo.css`. It can’t reference CSS from `miscMultipleTemplates.css` or `templateOne.css`.

```ascii
MiscMultipleTemplates
   ├──miscMultipleTemplates.js
   ├──miscMultipleTemplates.js-meta.xml
   ├──templateOne.html
   ├──templateOne.css
   ├──templateTwo.html
   └──templateTwo.css
```

If you include a template with a matching name, `miscMultipleTemplates.html`, the default `render()` method returns that template unless you include an override discussed in the previous example.

**tip:** Check out the `miscMultipleTemplates` component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/miscMultipleTemplates).

**See Also**

- [Render DOM Elements Conditionally](https://developer.salesforce.com/docs/platform/lwc/guide/create-conditional.md)
- [Lifecycle Hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks.md)
