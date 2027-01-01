---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffdf18933863d044e8ba2206d3e827162a7dd0050c477cf566a79f369e4d64e
title: Determine the Promotion Categories Assigned to the Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_determining_the_promotion_categories_that_are_assigned_to_the_pro_motion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_determining_the_promotion_categories_that_are_assigned_to_the_pro_motion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26ac1303ca3dff299e67b00e0a7a8b2ee28f803c0bb7eef6c3bd5f9463097991
description: The system considers the Promotion Access Definition Policy of the sales org and the promotion’s anchor customer or anchor customer set to determine the promotions that a user can access.
products:
  - Consumer Goods
release: "264"
---
# Determine the Promotion Categories Assigned to the Promotion

The system considers the Promotion Access Definition Policy of the sales org and the promotion’s anchor customer or anchor customer set to determine the promotions that a user can access.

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

While creating a promotion for a customer or a customer set, the system generates a Promotion Product Share record for each product category to which the user has access. The Promotion Product Share record is used along with the Product Category Share object to determine the categories that the user has access to in a promotion.

This table explains how Promotion Product Share is determined from the Product Category Share:

| If | Then |
| --- | --- |
| The promotion has product categories for which the user has Read or Write access. | The user can add or remove such categories to or from the promotion. |
| The product categories for which the user has Read or Write access aren’t assigned to the promotion. | The user can add or remove such categories to or from the promotion along with the other product categories. |

Whenever a category is included in the promotion, the system creates a Promotion Product Share record for the included category. Similarly, when a category is removed from the promotion, the system deletes the Promotion Product Share record of the category.