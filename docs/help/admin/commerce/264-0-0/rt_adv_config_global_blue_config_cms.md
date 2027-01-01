---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab2c0ea33e5ded4d7786cb9216b6e0d12cf6c2bcdb0a8178548ee7c2f09de0a3
title: Configure Global Blue in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_global_blue_config_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue_config_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2b694b3ab62f4cb61ec2f0bd70778a0db4f3e3266727a189bd7fb3ecad20eb
description: To issue tax-free forms in the POS app, integrate Global Blue in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Configure Global Blue in Point of Sale CMS

To issue tax-free forms in the POS app, integrate Global Blue in Point of Sale CMS.

1. Go to **Integrations** | **Tax-Free Integrations**, and then create a configuration.
2. Select **Global Blue**as the tax-free provider (1).
3. Enter the **Base URL** provided by Global Blue (2).
4. Under **Global Blue Stores**, associate the configuration with each store that supports Global Blue (3). ![A screen displays options for Global Blue integration in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_global_blue_config_cms.png) 
    1. To add stores in bulk including Desk ID, click **ADD** and select **Import Values from CSV**. Example CSV file: [Global Blue Store File.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/global_blue_stores.csv)
    2. If your store has a unique Desk ID per register, configure register-level Desk IDs using either of these methods.
        
        - Go to **Store Management | Register | Register GB Desk ID** and assign a unique Desk ID to each register manually.
        - Use the **Register Feed** to bulk-configure Desk IDs across registers.
5. Configure country-specific fields. If you operate stores in France, Italy, or Portugal, complete the additional configurations to comply with local tax-free regulations.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72739e133">Country</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72739e136">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e133 ">France</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e136 ">For items priced above 500 EUR, configure these product feed attributes so the POS
                  can send the required compliance data: goodCategory, brand, color</td>

              </tr>
              <tr class="">
                <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e133 ">Italy</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e136 ">
                  <ul>
                    <li>Turn on Generate Tax-Free Document Number in Point of Sale CMS. This flag automatically generates sequential tax-free document numbers for all issuances and void operations. This consecutive counter ensures compliance with Italian tax-free documentation standards.</li>

                    <li>For items with a VAT rate of 0%, set the goodCategory product attribute to the appropriate value. Consult your Global Blue account manager for accepted values.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e133 ">Portugal</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d72739e136 ">For items priced above 500 EUR, configure the serial number attribute. For more information about adding a serial number during fulfillment or checkout, see Serialized Products in the POS App Flow.</td>

              </tr>
            </tbody>
          </table>
6. Save your changes.

#### See Also

- [_Salesforce Help:_ Manage Global Blue Tax-Free Forms in the POS app](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_global_blue.htm&release=264.0.0&type=5 "Create and print tax-free forms for eligible customers at checkout by using Global Blue in the POS app.")