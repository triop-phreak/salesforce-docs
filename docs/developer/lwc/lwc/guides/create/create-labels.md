---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1d0cf309f65ca051ca4f9c99c3b4588562d481d98493f9fbf910a7b044ea71c
title: Access Labels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-labels.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-labels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b55aae993ecc305f5d6f8910738f25a22cca4cb4d0224829042ea40f8fe0e16
products:
  - Salesforce Platform
---
# Access Labels

Import labels from the `@salesforce/label` scoped module. Custom labels are text values stored in Salesforce that can be translated into any language that Salesforce supports. Use custom labels to create multilingual applications that present information (for example, help text or error messages) in a user’s native language.

```javascript
import labelName from "@salesforce/label/labelReference";
```

- `labelName`—A name that refers to the label.
- `labelReference`—The name of the label in your org in the format `namespace.labelName`. We use this format because it’s the same format used in managed packages, in Visualforce, and in other Salesforce technologies. You can use the same format to access labels, `myns.labelName`, regardless of where you’re accessing them.

This sample code imports two labels.

```javascript
// labelExample.js
import { LightningElement } from "lwc";

// Import the URL for the static resource named 'salesforceLogo'
import SALESFORCE_LOGO from "@salesforce/resourceUrl/salesforceLogo";

// Import custom labels
import greeting from "@salesforce/label/c.greeting";
import salesforceLogoDescription from "@salesforce/label/c.salesforceLogoDescription";

export default class LabelExample extends LightningElement {
  // Expose the static resource URL to use in the template.
  logoUrl = SALESFORCE_LOGO;

  // Expose the labels to use in the template.
  label = {
    greeting,
    salesforceLogoDescription,
  };
}
```

To use the labels in the template, use the same `{property}` syntax that you use to reference any JavaScript property.


```html
<!-- labelExample.html -->
<template>
  <c-page-header
    header="Using static resources and custom labels"
    description="This sample shows how to reference external items like static resources and custom labels"
  ></c-page-header>

  <c-card>
    <img src={logoUrl} alt={label.salesforceLogoDescription} width="100" /><br />
    <br />
    {label.greeting}
  </c-card>
</template>
```

In a Salesforce DX project, label files can live in any subdirectory of `force-app/main/default`. For example, this file named `ExampleLabels.labels-meta.xml` lives in `force-app/main/default/mylabels`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomLabels xmlns="http://soap.sforce.com/2006/04/metadata">
    <labels>
        <fullName>quoteManual</fullName>
        <value>This is a manual quote.</value>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Manual Quote</shortDescription>
    </labels>
    <labels>
        <fullName>quoteAuto</fullName>
        <value>This is an automatically generated quote.</value>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Automatic Quote</shortDescription>
    </labels>
</CustomLabels>
```

**See Also**

- [_Salesforce DX Developer Guide_: Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm)
- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/articleView?id=cl_about.htm)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
