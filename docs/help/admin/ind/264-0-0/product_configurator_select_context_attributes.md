---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14eb0eb27336c73a8866837a90875542afe319a2077554d43a8c6e4d526588d
title: Select Context Attributes to Improve Configurator Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_select_context_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_select_context_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3046e1cfdfa40a8b1ab5ebc0490028f0fad9c2ba691c9565c34333eb3ad63873
description: Select specific context attributes that you want the Configuration API to query and return, instead of it returning all of them by default. Your selection narrows the query and the response to the data that your configurations need, so Product Configurator responds faster, even for large transactions.
products:
  - Revenue Cloud
release: "264"
---
# Select Context Attributes to Improve Configurator Performance

Select specific context attributes that you want the Configuration API to query and return, instead of it returning all of them by default. Your selection narrows the query and the response to the data that your configurations need, so Product Configurator responds faster, even for large transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d105100e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105100e78 ">To create and edit a product configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105100e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

If you don't select any context attributes, the Configuration API continues to query all context attributes. Your existing flows keep working with the same performance as before.

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Open your product configurator flow.
3. Edit the screen element and select the **Product Configurator Data Manager** component.
4. For the Context Definition attribute, select the context definition that defines the data structure for the Configuration API to query. The context definition determines which context nodes and attributes you can select.
5. For the Context Node attribute, select a context node that contains context attributes for the Configuration API to query. You can select context attributes from multiple nodes as needed. Your selections persist when you switch nodes.
6. In the Context Attributes section, from the Available Attributes list, select the context attributes that you want the Configuration API to query. To improve performance, select only the attributes that you need.
    
    ![Select Context Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_cpecontext_attribute.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Context attributes that are essential to the user interface functionality are preselected and locked.
7. Repeat steps 5 and 6 for every context node that you want to select attributes from.
8. Save your changes and activate the flow.