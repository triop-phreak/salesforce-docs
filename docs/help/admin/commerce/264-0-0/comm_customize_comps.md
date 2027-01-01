---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b1c4293ebdf52b877039945fd1578133725091704a259eab74de572c2ebde83
title: Assign a Page Layout for a Custom Store Header or Footer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_customize_comps.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_customize_comps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa0aa5590fade1d20178811b834d69fe61cec5f67f5f6167f1ca2c0755f31e1e
description: B2B stores created with the LWR template include responsive header and footer components. Alternatively, a developer can build a custom header or footer. For each page where you want to use a custom header or footer, assign the commerce custom layout using Experience Builder.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Assign a Page Layout for a Custom Store Header or Footer

B2B stores created with the LWR template include responsive header and footer components. Alternatively, a developer can build a custom header or footer. For each page where you want to use a custom header or footer, assign the commerce custom layout using Experience Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Complete these steps for each page where you want to use a custom header or footer.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder.**
3. In Experience Builder, click the gear icon on the page that you want to change.
4. In the Layout section, select the checkbox next to **Override the default theme layout for this page**.
5. From the Theme Layout dropdown, select **Commerce Custom Layout**.

The page now has blank top and bottom sections where the developer can add the custom header and footer. For more information, see [Build Custom Components](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_custom_component.htm).

#### See Also

- [Website Design for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_template.htm&release=264.0.0&type=5 "Use the Website Design workspace to add basic design elements to your store without leaving the Commerce app. For example, add your logo and set fonts, colors, and button styles. For more advanced design changes, such as configuring store components, pages, or navigation, you can move out of the Commerce app to Experience Builder.")