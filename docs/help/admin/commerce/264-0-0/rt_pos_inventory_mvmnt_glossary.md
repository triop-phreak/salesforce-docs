---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 573c6c256cd92bf9e2e7681104c219b8966b4e829528e24f474f761b548c8d38
title: Inventory Movement Glossary of Terms and Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_mvmnt_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mvmnt_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 664591ff65b3ff411a8645be45c07c02ad935580de7d4cd08b130979b2043f7a
description: This article explains the methods Point of Sale uses to calculate inventory buckets within its inventory management system. Additionally, it includes a table that shows how these buckets are impacted by specific actions in the POS app.
products:
  - Commerce
release: "264"
---
# Inventory Movement Glossary of Terms and Definitions

This article explains the methods Point of Sale uses to calculate inventory buckets within its inventory management system. Additionally, it includes a table that shows how these buckets are impacted by specific actions in the POS app.

## Inventory Buckets & Descriptions

  
| Bucket | Description | Calculation Method |
| --- | --- | --- |
| Quantity On Hand (QTYOH) | Physical inventory of an item. | Sum of ALOC, SS, SQTY, NFS, FLD, RET |
| Available (AVBL) | Inventory amount that can be sold. | QTYOH - (ALOC + SS + RET + NFS + FLD) |
| Allocated (ALOC) | Inventory reserved for carts, transfers, and Buy Online, Pick-up In Store (BOPIS) transactions. | Updated from transactions and features |
| Safety Stock (SS) | Inventory kept as a buffer to manage risk of stockouts. | Set and updated manually or by corporate policy |
| Quantity In Transit (QIT) | Inventory currently being transferred between locations. | Updated from posted store transfers and ASN from warehouse to store |
| Not For Sale (NFS) | Inventory not available for sale, typically held for adjustments and not yet posted. | Updated from adjustments pending post |
| Returned (RET) | Inventory returned due to damage or defects, including Return to Vendor (RTV) items pre-posting. | Updated through returns and bucket adjustments, and relieved by Return to Vendor (RTV) transactions |
| Floor Demo (FLD) | Inventory set aside for in-store demonstrations. | Manually updated |

## Inventory Buckets & Descriptions

This table illustrates how inventory buckets are impacted by various actions related to sales, returns, and BOPIS (Buy Online, Pick-up In Store) orders within the POS app. For additional details on inventory transfers and receivings, please see the referenced [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241580e182">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241580e185">Impact on Inventory Buckets</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e182 ">Sales</td>

            <td data-label="Impact on Inventory Buckets" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e185 ">
              <ul>
                <li>Item scanned into cart <ul>
                    <li>Quantity is increased in the Allocated (ALOC) bucket and decreased in the Available
                      (AVBL) bucket.</li>

                  </ul>

                </li>

                <li>Sales transaction completed <ul>
                    <li>Quantity is decreased in both the Allocated (ALOC) and Available (AVBL) buckets.</li>

                  </ul>

                </li>

                <li>Item deleted from cart <ul>
                    <li>Quantity is decreased in the Allocated (ALOC) bucket.</li>

                  </ul>

                </li>

                <li>Cart voided <ul>
                    <li>All item quantities are decreased in the Allocated (ALOC) bucket.</li>

                  </ul>

                </li>

                <li>Suspended cart deleted <ul>
                    <li>All item quantities are decreased in the Allocated (ALOC) bucket.</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e182 ">Returns</td>

            <td data-label="Impact on Inventory Buckets" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e185 ">
              <ul>
                <li>Item returned as "Damaged" <ul>
                    <li>Quantity is increased in the Returned (RET) bucket.</li>

                  </ul>

                </li>

                <li>Item returned with other reasons <ul>
                    <li>Quantity is increased in the Available (AVBL) bucket.</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e182 ">Buy Online, Pickup In Store (BOPIS)</td>

            <td data-label="Impact on Inventory Buckets" class="slds-cell-wrap" style="vertical-align:top;" headers="d241580e185 ">
              <ul>
                <li>Order created in-store <ul>
                    <li>All items in the order are allocated in the Allocated (ALOC) bucket.</li>

                  </ul>

                </li>

                <li>Order shipped <ul>
                    <li>Quantities are decreased in both the Allocated (ALOC) and Quantity On Hand (QTYOH)
                      buckets.</li>

                  </ul>

                </li>

                <li>Remaining items in BOPIS order <ul>
                    <li>Remaining quantities are decreased in the Allocated (ALOC) bucket.</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>