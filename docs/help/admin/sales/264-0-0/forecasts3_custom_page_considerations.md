---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780e3bd2e57e7eed47c448c0b2df3fd327643ca1040f0c6ec9c0d051b48349ad
title: Considerations for Custom Forecasts Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_custom_page_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_custom_page_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e952a020932a7f6cb4fea6b08a3ece3fbd476eb60fd71e00fcf015174d86cfa
description: Keep in mind important considerations and guidelines when building custom forecasts pages using Lightning App Builder.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Custom Forecasts Pages

Keep in mind important considerations and guidelines when building custom forecasts pages using Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- If a custom page isn’t active for a user’s profile or your company, a default forecasts page is used and contains the forecasts components: Forecasts Header, Forecasts Summary, and Forecasts Opportunity List.
- Use the default template for the forecasts page type, or create your own compatible template to change the layout.
- To work correctly, each forecasts page requires a Forecasts Header component, which includes the selections for data range and other settings. For the best experience, include the Forecasts Summary and Forecasts Opportunity List components.
- To avoid unnecessary scrolling when the forecasts page loads, the focus is directed to the Forecasts Summary component. Place that component near the top of the page.
- If you include the Tab and Accordion components on your page, the components nested in those tabs don’t respond to selections made in the Forecasts Header on the page. Tab and Accordion components work best for components that aren’t dependent on forecasting.
- The forecasts page type supports custom Lightning Web Components and Aura components.
- Custom components added to a forecast page can respond to data published from the Forecasts Header, Forecasts Summary, and Forecasts Opportunity List components. However, the forecasts components themselves aren’t able to respond to data published from a custom component.

#### See Also

- [Build Custom Forecasts Pages That Work for Your Business](https://help.salesforce.com/s/articleView?id=sales.forecasts3_custom_page_build.htm&release=264.0.0&type=5 "Using Lightning App Builder, create custom forecasts pages that include all the information your sales leaders require to drive accurate forecasts that support your unique business needs. Build pages that contain standard and custom components that fit your unique sales process.")
- [_Developer Guide_: Create a Custom Lightning Page Template Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_template_component.htm)