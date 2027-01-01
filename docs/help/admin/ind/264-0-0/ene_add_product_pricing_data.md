---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbbeb4a31fe98e9f1ef9e8a94d91ec828e982cd5117627b85e6ca4196aedf6b9
title: Add Product and Pricing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_add_product_pricing_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_add_product_pricing_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b993263854e16400046a5a7185b4c6dc71b8ccd81110f51044bd674c7cb28bb4
description: To add sample data, download and execute specific Apex classes. This process creates the necessary records for the features to function correctly.
products:
  - Energy and Utilities
release: "264"
---
# Add Product and Pricing Data

To add sample data, download and execute specific Apex classes. This process creates the necessary records for the features to function correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62294e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

To use the Energy and Utilities Cloud Sales features, download the reference products and sample data according to the desired features:

- Reference (or sample) Products
    - Product images: Download and extract the [product images](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/enu_sales_sample_product_images.zip).
    - Product data: Download the [EUSalesRLMSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUSalesRLMSampleData.cls) and [EUSalesRLMCreateSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUSalesRLMCreateSampleData.cls) Apex class files.
    - Pricing Data: Download the following Apex class files:
        - [EUSalesRLMPricingSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUSalesRLMPricingSampleData.cls)
        - [EUSalesRLMPricingSampleDataPart2.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUSalesRLMPricingSampleDataPart2.cls)
        - [EUSalesRLMPricingSampleDataCreation.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUSalesRLMPricingSampleDataCreation.cls)
- Tariff Comparison
    
    Make sure you download and add the files for reference products if you've not already downloaded them as a part of setting up the reference products.
    
    - Tariff Sample Data: Download the [EUServiceAppsSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUServiceAppsSampleData.cls) and [EUServiceAppsSampleDataCreation.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUServiceAppsSampleDataCreation.cls) Apex class files.

1. Add the product images.
    1. Download and extract the [product images](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/enu_sales_sample_product_images.zip).
    2. From the App Launcher, search for and select **Files**.
    3. Select **Upload Files**. You can upload up to 10 files at a time.
    4. Upload the product images.
2. Add sample product data and repeat the following steps in the following order using the corresponding downloadable files: reference products sample data, reference products pricing data, and tariff comparison sample data.
    1. From **Setup**, in the Quick Find box, enter and select Apex Classes.
    2. Select **New** and copy the code from each downloaded file into a new Apex Class window, saving each one.
    3. From **Setup**, select **Developer Console**.
    4. In the Developer Console, select **Debug**, and then **Open Execute Anonymous Window**.
    5. Paste the following code snippet into the anonymous window: \[Downloaded file name without the extension\].createRecords();
        
        If your file name is EUServiceAppsSampleDataCreation.cls, copy this code into the anonymous window: EUServiceAppsSampleDataCreation.createRecords();.
    6. Select **Execute**.