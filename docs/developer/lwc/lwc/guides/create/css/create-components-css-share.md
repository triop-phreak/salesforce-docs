---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3720390eb8636721ac4aedf279d5bd12a3e7ad735d5b9ba3cb41df423b0360f1
title: Share CSS Style Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-share.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6209fc37e61a2e696b50f18b169567654afa5a3ef0fedeaece35b51ae58cb81f
products:
  - Salesforce Platform
---
# Share CSS Style Rules

Create a consistent look and feel for Lightning web components using a common CSS module. Define styles in the CSS module, and import the module into the components that you want to share styles.

You can import one or more CSS modules. The imported style rules apply to the template just like non-imported style rules. Lightning Web Components (LWC) supports the [CSS cascade algorithm](https://developer.mozilla.org/en-US/docs/Web/CSS/Cascade).

```css
/* myComponent.css */

/* Syntax */
@import "namespace/moduleName";

/* Example */
@import "c/cssLibrary";

/* Note: Lightning web components can access modules only from the c and lightning namespaces
under Lightning Locker. If Lightning Web Security is enabled, Lightning web components 
can access modules from other namespaces. */
```

For more information about `@import`, see [MDN web docs: `@import`](https://developer.mozilla.org/en-US/docs/Web/CSS/@import). MDN lists two syntax statements:`@import {url}` and `@import {url list-of-media-queries}`. LWC doesn’t honor the `{list-of-media-queries}`.

1.  Create a Lightning web component that contains a CSS file and a configuration file. The folder and filenames must be identical. This component is your CSS module.

    ```
    cssLibrary
       ├──cssLibrary.css
       └──cssLibrary.js-meta.xml
    ```

2.  Define the style rules in the CSS file.

    ```css
    /* cssLibrary.css */
    h1 {
      font-size: xx-large;
    }
    ```

3.  The configuration file requires only these tags.

    ```xml
    <!-- cssLibrary.js-meta.xml -->
    <?xml version="1.0" encoding="UTF-8" ?>
    <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
        <apiVersion>49.0</apiVersion>
        <isExposed>false</isExposed>
    </LightningComponentBundle>
    ```

4.  In the CSS file of a Lightning web component, import the CSS module.

    ```
    myComponent
       ├──myComponent.html
       ├──myComponent.js
       ├──myComponent.js-meta.xml
       └──myComponent.css
    ```

    ```css
    /* myComponent.css */
    @import "c/cssLibrary";

    /* Define other style rules for myComponent here */
    ```

5.  Imported style rules are applied to the template just like non-imported style rules. All style rules cascade. In the `myComponent.html` template, the text in the `<h1>` tag uses the `xx-large` style defined in `cssLibrary.css`.

    ```html
    <!-- myComponent.html -->

    <template>
      <h1>Words to the Wise</h1>
      <p>An apple a day keeps the doctor away.</p>
    </template>
    ```

**tip:** You can play with the code in a playground at [lwc.dev/guide/css](https://lwc.dev/guide/css#share-css-style-rules).

**See Also**

- [MDN: @import](https://developer.mozilla.org/en-US/docs/Web/CSS/@import)
