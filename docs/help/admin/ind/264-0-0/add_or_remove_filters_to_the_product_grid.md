---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfac47ff9d5933f2cfcb1bc3293a71dd08bb22db8fb384e087cfbbc3d3680458
title: Maintain Filters in Manage Products Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_or_remove_filters_to_the_product_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_or_remove_filters_to_the_product_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfae1bc8392087db0ca31bfbaf38089711ae8ce47a90356a303856acb367af32
description: Add or remove Product filters from the Manage Products Grid. The filters on the Manage Products page use the fields in the criterion information section of a product or product group.
products:
  - Consumer Goods
release: "264"
---
# Maintain Filters in Manage Products Card

Add or remove Product filters from the Manage Products Grid. The filters on the Manage Products page use the fields in the criterion information section of a product or product group.

### Required Editions

You can configure these Lightning web components:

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

- Promotion Card - Products
- Trade Planning

The criterion information fields are static and don't change over time. Regularly review and update these fields, along with the product level field and make sure that they align with the product hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If you make changes to the product hierarchy, ensure that the filter criteria that you use on the manage products screen align with the new hierarchy levels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can’t add formula fields as filters in the Manage Products card.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The Manage Products filter excludes categories assigned to newly created and activated product managers. This restriction applies to existing promotions and new promotions created through copy, push, or derive processes.

1. From Setup, go to Object Manager, and then find and select **Product**.
2. Click **Field Sets**, and then go to or create the FilterCriteria field set.
    
    - If you want the new field in all sales orgs, use the cgcloud\_FilterCriteria field set.
    - If you want the new field in a specific sales org, use the FilterCriteria\_<sales org name> field set.
3. Add the relevant fields for your filter.
    
    The Description (Description\_1\_\_c) and Product Level (Product\_Level\_\_c) fields are already internally used by the system.
4. Go to **Setup** | **Custom Settings** | **System Setting**, and then locate or create the relevant Product\_FilterCriteria record to add to your Product2 field name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note Each Product\_FilterCriteria record name must end with a sequence number from \_1 through \_99. Use one of these formats:
    
    - For all sales orgs: Product\_FilterCriteria\_<N>
        
        For example, Product\_FilterCriteria\_1
    - For a specific sales org: Product\_FilterCriteria\_<sales org>\_<N>
        
        For example, Product\_FilterCriteria\_0001\_1 where <sales org> is 1–4 alphanumeric characters and <N> is a number from 1 through 99.
    
    If the sequence number is missing, the Update Product Filter Cache (REFRESHPRODUCTCACHE) process fails with error INCACHE0020: Wrong FilterCriteriaName.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note Add all fields that you add into the field set to the Product\_FilterCriteria\_<x>System Setting records. Ensure that the fields that you add or remove from the FilterCriteria\_<x> field set are also added or removed from the Product\_FilterCriteria\_<x> records.
5. Go to the Salesforce Data Sync tab, select **System Settings** from the dropdown, and then click **Sync**.
    
    Wait for the SFDataSyncWorker process to complete. You can monitor the status from the Batch Run Status tab.
6. Go to Promotion Templates, and then click **Update Product Filter Cache**.
    
    Wait for the REFRESHPRODUCTCACHE process to complete. You can monitor the process status on the Batch Run Status record.
7. To view the new filter on the Manage Products page, click **Add more filters**.
8. If you want to show your new filter, in Lightning Page Builder, on the component instance, modify the Products Grid Fixed Filters design property.
    
    This property is a JSON array that uses the ordered list of Product2 SObject fields to filter:
    
    ```
    [
      "criterion_1_product__c",
      "criterion_3_product__c",
      "pack_size__c",
      "container_size__c"
    ]
    ```
    
    Ensure that the fields:
    
    - Specify cgcloud fields without namespaces.
    - Have field names in lowercase.
    - Are included in the relevant FilterCriteria field set.
    - Are included in the relevant Product\_FilterCriteria system setting.

If the filter doesn't appear on the Manage Products page, make sure that at least one relevant product has data entered in the fields. The product must be accessible to the user and relevant to the promotion.

- **[Example of Field Set Assignment for Sales Orgs](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_add_filter.htm&release=264.0.0&type=5)**  
    Here’s an example to help you to understand field set assignment for sales orgs.