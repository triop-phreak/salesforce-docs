---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1a8f54b82a742706db75cb265125a05bbada759ebcf25412b924f67089395c
title: Third-Party Configurator UI Component HTML File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_ui_component_html_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_html_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb08f5b01f8604c9713c16f623045cf511c3097fe06b9fc45a0f774d357615d4
description: Every UI Lightning web component (LWC) has an HTML file with the root tag <template>. The HTML file follows the naming convention componentName.html, for example, myComponent.html.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator UI Component HTML File

Every UI Lightning web component (LWC) has an HTML file with the root tag `<template>`. The HTML file follows the naming convention componentName.html, for example, myComponent.html.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

This example shows the basic structure for an HTML file for a component.

```
<template>
  <p>My third party configurator flow component</p>
</template>
```

#### See Also

- [Create a Third-Party Configurator UI Component](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_create.htm&release=264.0.0&type=5 "Create a Lighting web component (LWC) to use as a custom third-party configurator UI component and add the custom component to the product configuration flow.")