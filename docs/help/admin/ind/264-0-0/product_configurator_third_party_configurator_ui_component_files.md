---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8543d5a3e40dbb5832f99feac38ad529c1c82e43e6c5649e5e404ad181b14edc
title: Third-Party Configurator UI Component Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_ui_component_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4092c9908f20a94b4561083e0d0b62205c0433f1a7e29d990889f30f01b749fb
description: A Lightning web component that renders UI must include an HTML file, a JavaScript file, and a metadata configuration file.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator UI Component Files

A Lightning web component that renders UI must include an HTML file, a JavaScript file, and a metadata configuration file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions of <span>Revenue Cloud</span> where Product Configurator is enabled</td></tr></tbody></table>

- **[Third-Party Configurator UI Component HTML File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_html_file.htm&release=264.0.0&type=5)**  
    Every UI Lightning web component (LWC) has an HTML file with the root tag `<template>`. The HTML file follows the naming convention componentName.html, for example, myComponent.html.
- **[Third-Party Configurator UI Component JavaScript File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_javascript_file.htm&release=264.0.0&type=5)**  
    Every component has a JavaScript file. For the third-party configurator UI component, this file contains all the logic for sending and receiving data and interacting with the configurator.
- **[Third-Party Configurator UI Component Metadata Configuration File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_metadata_file.htm&release=264.0.0&type=5)**  
    The configuration file defines the metadata values for the component, including supported targets and the design configuration.