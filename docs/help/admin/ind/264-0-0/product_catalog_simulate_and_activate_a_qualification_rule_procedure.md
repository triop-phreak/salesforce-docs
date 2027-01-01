---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 047f4aeece110914814eab5f82ecf4e1c54314c4d47479a32546973027aeab77
title: Simulate and Activate a Qualification Rule Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_simulate_and_activate_a_qualification_rule_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_simulate_and_activate_a_qualification_rule_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f35300dd927905e928f5ca7e347f211f08b1e0c6d3212a2bed65ec1ecf911afe
description: Before you activate your qualification rule procedure, run simulations to test whether the rules you defined in the decision table are accurate and give you the desired output. If your rule procedure doesn’t work as expected, edit the values and simulate again. When you’re satisfied, activate the rule procedure version.
products:
  - Revenue Cloud
release: "264"
---
# Simulate and Activate a Qualification Rule Procedure

Before you activate your qualification rule procedure, run simulations to test whether the rules you defined in the decision table are accurate and give you the desired output. If your rule procedure doesn’t work as expected, edit the values and simulate again. When you’re satisfied, activate the rule procedure version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118948e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">To create a qualification rule procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">To use a decision table: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">Rules Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">To create a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118948e62 ">
              <span>Context Service Admin</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Qualification Rules Procedures**.
2. From the Qualification Procedures list view page, open the qualification rule procedure version in the Expression Set Builder.
    
    ![Open the qualification procedure version in expression set builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_qual_proc_versions.png)
3. Click **Simulate**.
    
    ![Simulate a qualification procedure from expression set builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_simulate_procedure.png)
4. To pass sample data to the expression set for simulation, select an input mode from the input tab.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d118948e161-option" id="d118948e165">Simplified</th><td style="vertical-align:top;" headers="d118948e161-desc d118948e165">Enter sample values for the variables defined in the qualification rule procedure in the form. To export the sample data as JSON input, click <strong class="uicontrol">Export JSON Input</strong> (1).</td></tr><tr class=""><th style="vertical-align:top;" headers="d118948e161-option" id="d118948e177">Advanced</th><td style="vertical-align:top;" headers="d118948e161-desc d118948e177">Enter sample values for the variables defined in the qualification rule procedure in the JSON Input text box. Alternatively, download the sample JSON Input file (2), modify the file with your input values, and paste the updated JSON in the text box.</td></tr></tbody></table>
    
    ![Simplified input mode with an option to export the input JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_simplified_input_mode.png) ![Advanced input mode with an option to download the input JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_advanced_input_mode.png)
5. Add the product ids or product category IDs for the products for which you want to run the simulation. Leave the Is Qualified field blank.
6. Click **Simulate**.
7. The simulation results are visible in a tabular format under the Output tab. To view additional details, click **View Details**. The simulation results give you the reason for a product or product category disqualification. The qualified column indicates the product or product category qualification status.
    
    ![Simulation Results with a reason if the product category or product isn't qualified](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_simulation_results.png)
8. If you're happy with the simulation result, you’re ready to activate the qualification rule procedure. Perform these steps before activating your procedure:
    1. In the left pane, click **Expression Set Properties** ![Expression set properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_expression_set_properties.png), and enter a rank under Advanced Details. The rank can be any positive number.
        
        ![Set a rank in the qualification procedure properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_set_rank_in_qual_proc_properties.png)
    2. In the left pane, click **Element Details**
        
        ![Element details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_element_details.png)
        
        and select **Include in Output**.
        
        ![Select Include in Output in the Element Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_include_in_output.png)
    3. Save the qualification rule procedure.
9. Click **Activate**.

All the pieces are now in place for your qualification rule. As a best practice, check the Product Discovery Settings to ensure that you have the correct Context Definition and Qualification Procedure selected there.

To check these settings, go to Setup | Product Discovery | Product Discovery Settings.