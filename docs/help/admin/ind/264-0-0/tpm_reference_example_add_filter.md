---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ec4fd9b5d669362ebf05145d7928ecc63a1c35e7af23430b1cde91eea698ac5
title: Example of Field Set Assignment for Sales Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_example_add_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_add_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddee0bfe1e684adf782fae62ac2cad8158222f2ceb78abd93b502a1151ccf28b
description: Here’s an example to help you to understand field set assignment for sales orgs.
products:
  - Consumer Goods
release: "264"
---
# Example of Field Set Assignment for Sales Orgs

Here’s an example to help you to understand field set assignment for sales orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

1. Add fields to the FilterCriteria\_0001 field set.
    
    The image shows the list of fields added in the filter.
    
    ![Fields added in a filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_smart_ui_add_filter.png)
    
    The field set has these missing fields:
    
    - Pack Size Unit
    - Product Code
    - Name
2. Add all fields from the FilterCriteria\_0001 field set to the Product\_FilterCriteria\_0001\_<x> records.
    
    ![Correct config for fieldset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_smart_ui_add_filter_config.png)
    
    Considerations for adding the field set to sales orgs:
    
    - To include the new field in all sales orgs, select or create the **Product\_FilterCriteria\_<last index>** record.
    - To include the new field in a specific sales org, select or create the **Product\_FilterCriteria\_<sales org name>\_<last index>** record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note Each record supports only 255 characters. If adding your field name surpasses the limit, create a record by increasing the index by one. For example, you select Product\_FilterCriteria\_0001\_3, and the new field you add exceeds 255 characters. Then create the Product\_FilterCriteria\_0001\_4 system setting, and then add the field to the new record.
    - All Product\_FilterCriteria records are concatenated to generate the final list of fields. This concatenation produces a string whose field names are separated by commas and are without spaces. For example, you’ve Product\_FilterCriteria\_0001\_1 and Product\_FilterCriteria\_0001\_2 records with cgcloud\_\_criterion\_product\_1\_\_c and cgcloud\_\_criterion\_product\_2\_\_c values. When you concatenate these records, you get cgcloud\_\_criterion\_product\_1\_\_ccgcloud\_\_criterion\_product\_2\_\_c. The fields aren’t properly comma-separated. So, add a comma to the second indexed item (Product\_FilterCriteria\_0001\_2) so that the value is cgcloud\_\_criterion\_product\_2\_\_c. The final concatenation is cgcloud\_\_criterion\_product\_1\_\_c,cgcloud\_\_criterion\_product\_2\_\_c.