---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8f3c13d0a1b7b2c6bf095029efcfeb5f6836b755e48f62591e33cb7132b41bf
title: Promotion Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_promotion_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e762919dd3194cef192fa5edc3ff127027eeff2c467bb3a6dbb7e6e0aa543784
description: Promotion sharing is an add-on feature, provided outside the managed package, that uses Apex to control which promotion records and product categories users can access.
products:
  - Consumer Goods
release: "264"
---
# Promotion Sharing

Promotion sharing is an add-on feature, provided outside the managed package, that uses Apex to control which promotion records and product categories users can access.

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

With the general object-level security on the Promotion object, users with certain roles can access all the promotions and associated products.

The promotion sharing feature, via APEX classes and triggers, gives a declarative approach to determine the promotion records shared with a user and the product categories available for a user while adding, editing, or updating the promotion products.

The system allows only the users with a valid Read or Read or Write permission assigned via sharing rules to access promotions and sensitive information linked to the promotions.

The promotion sharing feature is provided as an add-on outside the managed package.

- **[Determine the User or User Group with Access to Product Categories](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_determining_the_user_user_group_who_have_access_to_product_categories.htm&release=264.0.0&type=5)**  
    Grant a user or user group Read or Read and Write access to a product category through the Product Managers and Managed Product related lists.
- **[Determine the Promotion Categories Assigned to the Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_determining_the_promotion_categories_that_are_assigned_to_the_pro_motion.htm&release=264.0.0&type=5)**  
    The system considers the Promotion Access Definition Policy of the sales org and the promotion’s anchor customer or anchor customer set to determine the promotions that a user can access.
- **[Determine the User or User Group with Access to Promotion Categories](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_determining_the_user_user_group_who_have_access_to_promotion_cat_egories.htm&release=264.0.0&type=5)**  
    The Product Category Share object is used in combination with the Promotion Product Share object to determine the categories that the user has access to in a promotion.
- **[Grant Promotion Access to the User or User Group](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_granting_the_user_access_to_promotions.htm&release=264.0.0&type=5)**  
    Control who can view or edit a promotion through category access: Read on one associated category to view, and Read or Write on all of them to edit.
- **[Technical Background for Promotion Sharing](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_technical_background.htm&release=264.0.0&type=5)**  
    This section provides details on the technicalities involved in implementing the promotion sharing feature.
- **[Install the Promotion Sharing Add-On](https://help.salesforce.com/s/articleView?id=ind.install_the_promotion_sharing_add_on.htm&release=264.0.0&type=5)**  
    The system activates the promotion sharing feature automatically after the promotion sharing metadata is successfully deployed in the org.