---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 681875c77f17c0348f60dca945780deeb16954eab1ce040780616f60d61707fb
title: Third-Party Configurator UI Component Integration into First-Party Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_integrate_third_party_configurator_ui_components_into_first_party_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_integrate_third_party_configurator_ui_components_into_first_party_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5059ee9a75ea60f15a88547abd478038271606e90b3b64f4d22a455b8130e74b
description: As a third-party user, apart from replacing the first-party configurator, you can also create a custom Lightning Flow UI configurator component and integrate the UI component to the first-party configurator UI. This approach provides a functional enhancement to the existing first-party configurator UI.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator UI Component Integration into First-Party Configurator

As a third-party user, apart from replacing the first-party configurator, you can also create a custom Lightning Flow UI configurator component and integrate the UI component to the first-party configurator UI. This approach provides a functional enhancement to the existing first-party configurator UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

To add a widget, include the Lightning Web Component (LWC) in the ISV managed package. After the LWC component is available, the product catalog admin modifies the default first-party configurator to add the third-party user’s custom LWC components. The widgets can interact with the first-party configurator data, including:

- Product details and bundle configurations.
- Product pricing and pricing results.
- Product attributes and their specified values.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a map widget that a third-party user develops by using the LWC platform’s map UI component. When you select a location on the map, the widget automatically updates the latitude and longitude coordinates stored as product attributes. Sales reps can use this widget to configure the location for a specific product.