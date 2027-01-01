---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fec84d2c0216a613429dbe604d9a75708af74ede1f0484f67521160a30cee1e
title: Configure Product Page and Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_tariff_page_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_tariff_page_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8587c883808b0086cfd5b93bf26852e3577a87f277d1cf88352b810ac3bc251f
description: Configure the product page layout, record types, specification types, and decision tables.
products:
  - Energy and Utilities
release: "264"
---
# Configure Product Page and Decision Tables

Configure the product page layout, record types, specification types, and decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98100e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">To configure product page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">To create and manage decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">To update B2C sales configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98100e71 ">
              <p>Consumer Sales User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Energy &amp; Utilities Sales
                Features</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_important.png)

Important If field encryption is enabled for the Account Name field of the Account object, the Tariff Comparison Account Search feature does not work.

1. [Adjust the product page layout](https://help.salesforce.com/s/articleView?id=ind.ene_adjust_product_page_layout.htm&language=en_US).
2. [Create Record Types for Products](https://help.salesforce.com/s/articleView?id=ind.ene_create_product_record_types.htm&language=en_US).
3. Add the distribution area field to the service point layout.
    1. From **Setup**, go to **Object Manager**.
    2. Search for and select **Service Point**.
    3. Click **Page Layouts**.
    4. Click **Service Point Layout**.
    5. Find the **Distribution Area** field under Fields and drag it down under the **Service Point Detail** header.
4. [Create Specification Types for Products](https://help.salesforce.com/s/articleView?id=ind.ene_create_product_spec_types.htm&language=en_US).
5. Create decision tables from templates.
    1. From **App Launcher**, go to **Business Rule Engine**.
    2. Select **Lookup Tables** and then select **New**.
    3. Select **Decision Table** and select **Next**.
    4. Select **Default** in Application Usage.
    5. For each of the following templates, add the specified API name and upload the corresponding CSV file. Be sure to enable each decision table after the upload is complete.
        
        - Template: [Catalog Category ConfigDT](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CatalogCategoryConfigDT_sample_csv.zip) ; API Name: **CatalogToCategoryAndServiceTypeDecisionTable**
        - Template: [AttributeBindingDT](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/AttributeBindingDT_sample_csv.zip) ; API Name: **EntityAndFieldToAttributeDecisionTable**
        - Template: [ServiceProductConfigDT](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ServiceProductConfigDTCSV.zip) ; API Name: **UtilitiesTariffComparisonProductConfig**
        - Template: [TariffAttributeConfigDT](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/TariffAttributeConfigDT_sample.zip)
        - Template: [ConsumptionParamDT](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ConsumptionParamDT_sample.zip)
    6. Create a decision table with these templates.
        
        - Template: AttributeDetailsConfigDT; API Name: **AttributeDetailsConfigDT**. No CSV file is required. After you save the changes, verify the populated values on the preview page, and then activate the decision table.
        - Template: AttributePicklistConfigDT; API Name: **AttributePicklistConfigDT**. No CSV file is required. After you save the changes, verify the populated values on the preview page, and then activate the decision table.
6. Verify the B2C sales configuration settings.
    1. From Setup, in the Quick Find box, enter Energy & Utilities Settings, and select **Energy & Utilities Settings**.
    2. In the B2C Sales Configuration section and ensure that the API names of all decision tables are the same.
        
        The attribute codes should contain comma-separated values for relevant attributes.