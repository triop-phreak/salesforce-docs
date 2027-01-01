---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92dd7302e298d6ce4e011a0924b9525c976d8044c5f07cddaf6c27d9018cc7ae
title: AuthorizationListSetupBatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_authorization_list_setup_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_authorization_list_setup_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bbbb60757da16f1f80ab6f039750c6a693f729a58b181953b168ffd90e7dd2d
description: Identify and create product authorization lists for stores (accounts with the Store role) based on the account hierarchy and the authorization list for the accounts in the hierarchy. The listed products in the authorization list are crucial for presetting the products in order items list (during orders) and surveys. The batch searches for the authorization list in the account hierarchy from the lowest to the highest. The batch finds and stops at the first hit in the hierarchy level and then considers all listings at that level as authorization lists for the store. The listing classification of an account, in turn, identifies the products for the store listing.
products:
  - Consumer Goods
release: "264"
---
# AuthorizationListSetupBatch

Identify and create product authorization lists for stores (accounts with the Store role) based on the account hierarchy and the authorization list for the accounts in the hierarchy. The listed products in the authorization list are crucial for presetting the products in order items list (during orders) and surveys. The batch searches for the authorization list in the account hierarchy from the lowest to the highest. The batch finds and stops at the first hit in the hierarchy level and then considers all listings at that level as authorization lists for the store. The listing classification of an account, in turn, identifies the products for the store listing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

Keep these considerations in mind during the batch run.

- The batch considers flatten account hierarchy (Flatten\_Account\_Hierarchy\_\_c) records where Result Level is Store.
- The batch considers only valid accounts with Store role (Current Date is between Store Valid From and Store Valid Thru in Account Extension).
- The batch runs ad-hoc or can be scheduled periodically and Salesforce runs the batch at the given time interval. If the batch is scheduled, it runs with a batch size in the corresponding batch process configuration record. If no batch process configuration record is found, it runs with the default batch size in the class, which is 200. Batch process configuration records are shipped via static resource CSV files during the org setup.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Batch process configuration records are shipped with the default batch size of 1 until Spring ’24 and with a size of 200 from Summer ’24.

## Batch Job Details

During a batch run, the batch query carries out these steps.

- By using the flatten account hierarchy, the batch query fetches all the store IDs and all the accounts above the store in the account hierarchy.
- Finds valid authorization lists for the accounts in the hierarchy. The query retrieves Product Assortment Customer records when all of these conditions are met.
    - Assortment type is Authorization List (Product Assortment Template’s Record Type as Assortment List).
    - Store assortment is valid Today (Current Date is between Start Date and End Date in Product Assortment Customer).
    - Assortment is valid Today (Current Date is between Valid From and Valid Thru in Assortment).
- Finds existing authorization list records for the stores in the Product Assortment Store table that the batch added in previous batches and are valid Today. The records are valid when:
    - Assortment type is Authorization List (Product Assortment Template’s Record Type as Assortment List).
    - Assortment is valid Today (Current Date is between Valid From and Valid Thru in Assortment).
- Identifies valid authorization lists for the stores Today. The batch process verifies if the Store is related to any list by using the Product Assortment Customer records (data retrieved by the batch in the second step). If any list is found, the batch considers that as the authorization list for the Store. If no list is found, the batch checks the accounts above the store in the account hierarchy, starting from the lowest to the highest. It checks the Product Assortment Customer relationships for each account in the hierarchy. When a list is found, the batch uses the authorization list at that level and stops the search.
- Add new authorization lists for the stores in Product Assortment Store that are valid Today. Keep the valid authorization lists for the stores found in the third step, and remove the invalid lists for the stores.

Post the batch query, the finish method of the batch finds invalid authorization lists for the stores that aren’t found during the query execution and removes the first 10,000 records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example

Here’s the account hierarchy for the account NTO CO where only the leaf nodes are the stores.

![Account hierarchy for the account NTO CO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_customer_hierarchy_nto.png)

Here are the valid authorization lists in the org.

   
| Name | Valid From | Valid Thru | Product Assortment Template |
| --- | --- | --- | --- |
| Listing A | 1/1/2000 | 1/1/2099 | Assortment List |
| Listing B | 1/1/2000 | 1/1/2099 | Assortment List |
| Listing C | 1/1/2000 | 1/1/2099 | Assortment List |
| Listing D | 1/1/2000 | 1/1/2099 | Assortment List |

Here are the related authorization lists for various accounts in the hierarchy.

   
| Assortment | Account | Valid From | Valid Thru |
| --- | --- | --- | --- |
| Listing A | NTO CO | 1/1/2000 | 1/1/2099 |
| Listing B | NTO West | 1/1/2000 | 1/1/2099 |
| Listing C | NTO Atlanta | 1/1/2000 | 1/1/2099 |
| Listing D | NTO Store 201 | 1/1/2000 | 1/1/2099 |

During the batch run, these authorization lists are added for the stores in the Product Assortments Store.

Product Assortments Store (Product\_Assortment\_Store\_\_c)

 
| Account | Assortment |
| --- | --- |
| NTO Store 320 | Listing B |
| NTO Store 302 | Listing B |
| NTO Store 210 | Listing C |
| NTO Store 202 | Listing C |
| NTO Store 201 | Listing D |

#### See Also

- [Consumer Goods Standard Objects](https://help.salesforce.com/s/articleView?id=ind.cg_task_rename_standard_object_labels.htm&language=en_US)