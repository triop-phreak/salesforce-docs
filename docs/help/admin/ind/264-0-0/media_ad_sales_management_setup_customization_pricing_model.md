---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa5e92dac472bce21139ec5d90cbc3537b95e936a8d6a3abd4e05fe3ffa5a450
title: Configure a Pricing Model of Your Choice (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_pricing_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: effe1ea829965dfccd54741486ee3215c3530f73f24b901bf0db75c69e846ab5
description: Advertising Sales Management supports the CPM and CPC pricing models by default. If your company also uses pricing models such as CPA and CPD, admins can configure the required to records to support the other pricing models of your company. This example walks your through the configuration of the CPA pricing model.
products:
  - Media
release: "264"
---
# Configure a Pricing Model of Your Choice (Example)

Advertising Sales Management supports the CPM and CPC pricing models by default. If your company also uses pricing models such as CPA and CPD, admins can configure the required to records to support the other pricing models of your company. This example walks your through the configuration of the CPA pricing model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22528e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">To create picklist values for object fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">To add picklist values for an attribute definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">Salesforce Pricing Design Time permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">To edit an Ad Availability View Configuration record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22528e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. Create CPA as a picklist value for the Pricing Model field of the Ad Quote Line and Ad Order Item objects.
    
    See [Required Picklist Values for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_picklist_values.htm&language=en_US).
2. Create a picklist value called CPA for the RateType attribute definition.
    
    See Add Pricing Models in [Configure Ad Product and Service Prices](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing_create.htm&language=en_US).
3. Update the RateType Ad Availability View Configuration record to include the CPA rate type.
    
    Here's the updated configuration value for the RateType record:
    
    ```json
    {
      "labelConfig": [
        {
          "value": "CPM",
          "uomLabel": "Per Impression",
          "quantityLabel": "Impression"
        },
        {
          "value": "CPC",
          "uomLabel": "Per Click",
          "quantityLabel": "Click"
        },
        {
          "value": "CPA",
          "uomLabel": "Per Action",
          "quantityLabel": "Action"
        }
      ]
    }
    ```
    
    See [Create Ad Availability View Configuration Record for Pricing Model](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_pricing.htm&language=en_US).