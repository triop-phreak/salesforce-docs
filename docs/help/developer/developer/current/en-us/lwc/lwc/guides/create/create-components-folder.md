---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 835555e614321feabfddd1995d3407e1fa3d3b900df0c2d91b42ce7aa3102582
title: Component Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a9ea7ccc2861c2737d86de3ab8cb5f9da8a62a5ea628489f7742a238e658043
products:
  - Salesforce Platform
---
# Component Folder

To define a component, create a folder that bundles your component’s files directly under the `lwc` folder. If you use [Salesforce DX Tools](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-cli.md), the folders are automatically created for you when you [create a project](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-sfdx-hello-world.md). The Salesforce DX project structure looks like this.

```ascii
force-app
    ├──main
        ├──default
            ├──aura
            ├──...
            ├──lwc
                ├──myComponent
```

A project includes a `force-app/main/default` folder that contains folders like `aura` and `lwc`. For more information, see [Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm).

## Component Files

The folder and its files must have the same name, including capitalization and underscores. However, a utility file that exports JavaScript code can have a different name, for example, `utils.js`.

```ascii
myComponent
   ├──myComponent.html
   ├──myComponent.js
   ├──myComponent.js-meta.xml
   ├──myComponent.css
   ├──myComponent.svg
   ├──utils.js
   └──__tests__
       ├──data
       └──myComponent.test.js
```

A component folder can include these files.

| File          | Required?                               | Created automatically using Salesforce DX Tools? | Description                                                                                                                                        |
| ------------- | --------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML          |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png)          | Provides a UI for the component. See [Component HTML File](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-file.md).                                                        |
| JavaScript    | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png)          | Defines the logic for a component. See [Component JavaScript File](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript.md).                                               |
| Configuration | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png)          | Defines the metadata values for the component. See [Component Configuration File](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-meta-file.md).                                 |
| CSS           |                                         |                                                  | Provides styling for the component. See [Component CSS File](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-file.md).                                                   |
| SVG           |                                         |                                                  | Enables a component to use a custom icon in Lightning App Builder and Experience Builder. See [Component SVG Icon](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-svg-icon.md). |
| Utilities     |                                         |                                                  | Shares code between components. See [Share JavaScript Code](https://developer.salesforce.com/docs/platform/lwc/js/js-share-code.md).                                                               |
| Test          |                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png)          | Provides Jest tests for a component. See [Write Jest Tests for Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md).      |

## Component Names

The folder and its files must follow these naming rules.

- Must begin with a lowercase letter
- Must contain only alphanumeric or underscore characters
- Must be unique in the namespace
- Can’t include whitespace
- Can’t end with an underscore
- Can’t contain two consecutive underscores
- Can’t contain a hyphen (dash)

**note:** Save each Lightning web component directly under the `force-app/main/default/lwc` root folder. You can't nest a component in another component folder.

Lightning web components match web standards wherever possible. The [HTML standard](https://html.spec.whatwg.org/multipage/custom-elements.html) requires that custom element names contain a hyphen.

Since all Lightning web components have a namespace that’s separated from the folder name by a hyphen, component names meet the HTML standard. For example, the markup for the Lightning web component with the folder name `widget` in the default namespace `c` is `<c-widget>`.

However, the Salesforce platform doesn’t allow hyphens in the component folder or file names. What if a component’s name has more than one word, like “mycomponent”? You can’t name the folder and files `my-component`, but we do have a handy solution.

Use camel case to name your component `myComponent`. Camel case component folder names map to kebab-case in markup. In markup, to reference a component with the folder name `myComponent`, use `<c-my-component>`.

```html
<!-- parent.html -->
<template>
  <c-my-component></c-my-component>
</template>
```

You can use underscores in component folder names, but they don’t map to kebab case in markup. The names are legal because the namespace is separated with a hyphen, but most users expect hyphens instead of underscores in a web component name. For example, this component’s markup references the `my_component` component. It’s legal, it just looks a little odd.

```html
<!-- parent.html -->
<template>
  <c-my_component></c-my_component>
</template>
```

**See Also**

- [Component Namespaces](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-namespace.md)
