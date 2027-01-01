---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 771f849ad57db5d3a421f4a8278addf6f5dc2ab7edd7f0a6c05f63b4eef3042e
title: Create Bundled Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_create_prd_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_prd_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52fe8266fa164157315d2106d8721b6d2f8e8c6a7b8987b1f26f004a3a26a09e
description: Bundled products are a group of products that are sold together as one unit.
products:
  - Insurance
release: "264"
---
# Create Bundled Products

Bundled products are a group of products that are sold together as one unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71718e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d71718e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

For configurable products, you can add or remove child products, alter product quantities, and configure product attributes at run time.

1. From the Product Catalog Management app's home page, click **Products**.
2. From the product list view page, click **New**.
3. Select a record type. The record type options appear only if your product designer has set up product specification types and product specification record types. The specification type field in the product takes the value of the product specification type associated with the record type. For example, Claim.
4. In the New Product window, specify the following values:
    1. Enter a name and description for the product. For example, Auto Claim Root
    2. Enter a product code.
    3. To assign product attributes, select a product classification using the **Based On** field. For example, Auto Claim Root Class. It can be entered by using Type ahead).
    4. Select **Bundle** under Product Type. This is what makes the product a bundled product.
    5. To make the product available for purchase, select **Active**.
    6. To create a configurable product bundle, select **Allowed** under Configure During Sale.
5. Select **Is Assetizable** if the product instance must persist and become a customer asset after the customer purchases it. The default value is true.
    
    The value of Is Assetizable on the root product of a product bundle applies to all child products in the bundle. For example, if Is Assetizable is selected on the root product, then every child product in the bundle is assetizable irrespective of the Is Assetizable value on the child product.
6. Save your changes.
7. Repeat Steps 2 through 6 to create products for Damaged Property and Involved Injury by using the details below.
    
    | product name | product code | based on | specification type | configure during sale | active | is assetizable |
    | --- | --- | --- | --- | --- | --- | --- |
    | Involved Injury | InvolvedInjury | Involved Injury Class | Claim Injury | Allowed | Yes | Yes |
    | Damaged Property | DamagedProperty | Damaged Property Class | Damage Property | Allowed | Yes | Yes |

After you create a product, you can assign it to catalog categories and subcategories. You can also configure product attributes. You can also add components to the bundle structure.