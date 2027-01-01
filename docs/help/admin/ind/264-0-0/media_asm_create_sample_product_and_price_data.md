---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195ce7449b235179380f4bf1d2bfd3fb1f57ae4cd36a04e65796e8cc18ceab97
title: Create Sample Product and Price Data for Advertising Sales Management Summer '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_sample_product_and_price_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_sample_product_and_price_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991a7ad07af373b3cd2d74f928f1eccb64084369ad709f5c458aae08323f4247
description: After you deploy Advertising Sales Management Summer '24, create sample product and price data in your org to test various Advertising Sales Management workflows.
products:
  - Media
release: "264"
---
# Create Sample Product and Price Data for Advertising Sales Management Summer '24

After you deploy Advertising Sales Management Summer '24, create sample product and price data in your org to test various Advertising Sales Management workflows.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin:

- Download the [Advertising Sales Management Summer '24 sample data ZIP file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001O5qn/5yCTbW0h7lBEbG1YzLf4cQ2HnJOZ_Lo_OYyCM_jhhII), and use the Alpha version of IDX Workbench to deploy these products to your target org.
- Download the [Advertising Sales Management Summer '24 Design Data setup file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001Vbab/sWdcRW9Cpa2_x3cqGi1fJz3GC8JQGGxggKf2P4z6Xzk).

To create sample product and price data in Advertising Sales Management:

1. From **Setup**, in the Quick Find box, enter Apex Classes and select it.
2. Create an apex class with the name ASMDesignDataSetup, and copy the contents from the ASM Summer '24 Design Data Setup file.
3. From the Developer console, run the appropriate code snippets to create sample data in your org. For instructions, see [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&type=5&language=en_US).
    
    To create design data for all media types, run this code snippet.
    
    `ASMDesignDataSetup handler = new ASMDesignDataSetup(); handler.setupAll();`
    
    To create design data for specific media types, run the appropriate code snippet.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45231e128">Media Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45231e131">Code</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e128 ">Digital media type</td>

                <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e131 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="media_asm_create_sample_product_and_price_data__codeblock_myq_jmm_1cc"><a name="media_asm_create_sample_product_and_price_data__codeblock_myq_jmm_1cc"><!-- --></a><code>ASMDesignDataSetup handler = new ASMDesignDataSetup();
handler.setupDigital();</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e128 ">TV media type</td>

                <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e131 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="media_asm_create_sample_product_and_price_data__codeblock_egd_kmm_1cc"><a name="media_asm_create_sample_product_and_price_data__codeblock_egd_kmm_1cc"><!-- --></a><code>ASMDesignDataSetup handler = new ASMDesignDataSetup(false); 
//skip validation which will insert the design time records 
//even if it's already present in the org.
handler.setupLinear(); //to insert design data for Linear.</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e128 ">Print</td>

                <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e131 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="media_asm_create_sample_product_and_price_data__codeblock_drq_kmm_1cc"><a name="media_asm_create_sample_product_and_price_data__codeblock_drq_kmm_1cc"><!-- --></a><code>ASMDesignDataSetup handler = new ASMDesignDataSetup();
handler.setupPrint();</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e128 ">Radio</td>

                <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d45231e131 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="media_asm_create_sample_product_and_price_data__codeblock_uk1_lmm_1cc"><a name="media_asm_create_sample_product_and_price_data__codeblock_uk1_lmm_1cc"><!-- --></a><code>ASMDesignDataSetup handler = new ASMDesignDataSetup();
handler.setupRadio();</code></pre>
                </td>

              </tr>
            </tbody>
          </table>

**See Also**

[Set Up a Print Media Ad Product](https://help.salesforce.com/s/articleView?id=ind.media_asm_print_set_up_product.htm&language=en_US)

[Set Up a Digital Media Product](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_digital_media_product.htm&language=en_US)

[Set Up a TV Ad Product](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_tv_ad_product.htm&language=en_US)

[Set Up a Radio Ad Product](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_radio_ad_product.htm&language=en_US)