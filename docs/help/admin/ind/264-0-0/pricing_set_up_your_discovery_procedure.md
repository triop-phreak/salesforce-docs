---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78d5925ca0a2aa01ec88b78f7ece5a0f55c732493104604c34ed1851b2343a2d
title: Configure a Discovery Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_up_your_discovery_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_your_discovery_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b83c7840c46056236e1a1a261d4b0d960b793b07d42499c52d162e4931845e7
description: To calculate a product's derived price, configure a discovery procedure with the elements required to gather all contributing factors.
products:
  - Revenue Cloud
release: "264"
---
# Configure a Discovery Procedure

To calculate a product's derived price, configure a discovery procedure with the elements required to gather all contributing factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183770e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183770e38 ">To create discovery procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183770e38 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183770e38 ">To run discovery procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183770e38 ">Salesforce Pricing Run Time</td>

          </tr>

        </tbody>
      </table>

1. From the App Launcher, find and select **Discovery Procedures**.
2. Click **New**.
3. Specify these details.
    
    1. Enter a name and then press Tab to autopopulate the API name.
    2. Select **Pricing Discovery** as the usage type.
    3. Associate the discovery procedure with a context definition.
    
    In all our examples, we’ll use the **SalesTransactionContext** context definition. We also recommend using the predefined **Default Discovery Procedure**, or you can modify it with a context definition of your choice.
4. Save your changes.
5. On the Details tab, in the Discovery Procedure Versions section, click the discovery procedure version that you want to work on.
    
    The Discovery Procedure Builder opens in a new tab.
6. To add your discovery elements, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png).
    
    1. If you want to map commonly used input variables, such as line items or net unit price, add the **Discovery Settings** element, followed by the **Map Line Item** element. These are optional.
    2. Add the **Fetch Pricing Rules** element and enter your values.
        
        Ensure that the Fetch Pricing Rules element is the first element in your pricing procedure.
    3. Add the **Map Products** element.
        
        The Map Products element uses the fixed input variables in the Fetch Pricing Rules element.
        
        For example, to derive the price of a contributing product within a single bundle in the quote line, use the Map Product element. Validate that the contributing product's parent bundle has the same ID by checking if the RootItem matches. If the contributing products share the same root product, then the derived price for the product is calculated.
    4. If your derived price record has set the pricing scope as Non-Transactional or Both, add the **Asset Discovery** element and map your variables.
        
        Non-transactional scope indicates that you can derive a product's derived from assets.
    
    ![Discovery Procedure Elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_discovery_procedures.png)
7. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_edit_page_icon.png), and enter 1 as the rank number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When more than one enabled version matches a discovery procedure, choose the version with the highest rank. For example, if two enabled versions have rank values set to 1 and 2, choose the version with rank 2.
8. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png), select **Include in Output**, and save your pricing procedure.
9. Save your changes.
10. Simulate your procedure to verify the queried data.
11. On the Input tab, enter your values and click **Simulate** again.
12. Activate your discovery procedure.