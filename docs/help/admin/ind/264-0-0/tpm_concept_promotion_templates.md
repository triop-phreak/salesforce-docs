---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f7ae2f28b70803ad03594d1728a01c440b10c46c281bd3519ee659c1337d1df
title: Promotion Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_promotion_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea26a78300e07466565f7f7acfacd247133211d656c5806109d7cf7191c1bb8b
description: A promotion template defines the type of promotion a key account manager can create. A business admin builds the template before KAMs create promotions from it.
products:
  - Consumer Goods
release: "264"
---
# Promotion Templates

A promotion template defines the type of promotion a key account manager can create. A business admin builds the template before KAMs create promotions from it.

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

Before a KAM creates a promotion, a business admin must create the promotion template.

The KAM can then use the template to create multiple promotions.

- **[Create a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion_template.htm&release=264.0.0&type=5)**  
    Create one promotion template and reuse the template with multiple promotions.
- **[Assign a Tactic Template to a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_a_tactic_template_to_a_promotion_template.htm&release=264.0.0&type=5)**  
    The Tactic Templates related list shows the list of tactic templates that are assigned to a promotion template. To create tactics while creating promotions using the promotion template, you can use only the tactic templates that are assigned to a promotion template.
- **[Update the Product Filter Cache](https://help.salesforce.com/s/articleView?id=ind.tpm_task_update_the_product_filter_cache.htm&release=264.0.0&type=5)**  
    To manually trigger a web service request from the promotion template page to refresh the product filter, your system admin can update the product filter cache.