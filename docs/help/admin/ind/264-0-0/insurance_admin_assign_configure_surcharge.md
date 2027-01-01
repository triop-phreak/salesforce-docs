---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 389a594c0684d75de81af69a4bb535795c312c4fc78b3deac51ecaffd6bd9071
title: Assign and Configure a Surcharge for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_assign_configure_surcharge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_assign_configure_surcharge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 927bf33dcaf99e691f14fda520e4ecfd8ba8edc8fd10683cf1f7a594239ddc92
description: Associate a surcharge with an insurance product and control when and how it's calculated. Set the sequence number to define calculation order, configure effective dates, and add rules that decide which quote line items the surcharge applies to.
products:
  - Insurance
release: "264"
---
# Assign and Configure a Surcharge for a Product

Associate a surcharge with an insurance product and control when and how it's calculated. Set the sequence number to define calculation order, configure effective dates, and add rules that decide which quote line items the surcharge applies to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d405388e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d405388e38 ">To assign surcharges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d405388e38 ">Manage Revenue Cloud</td>

          </tr>
        </tbody>
      </table>

The sequence number that you assign controls the order in which surcharges are calculated for the product. A surcharge with a lower sequence number is calculated before one with a higher number. This ordering is critical when one surcharge's value depends on another; for example, a tax calculated on a fee amount.

1. From the App Launcher, find and select **Products**.
2. Select the product that you want to add the surcharge to.
3. On the product record page, open the **Product Surcharge** tab and select **Add Product Surcharge**.
4. Select the surcharge from the list, then save your work.
5. Enter a **Sequence Number**.
    
    Surcharges with lower numbers are calculated first. For example, assign sequence 1 to a fee and sequence 2 to a tax that's calculated on the fee amount. Make sure that the sequence number is unique for each product surcharge related to a product.
6. Enter **Effective From** and **Effective To** dates to define when this surcharge is active for the product.
    
    These dates must fall within the parent surcharge's effective date range.
7. **Optional:** If the surcharge type is Fee, make sure the **Product** field is populated.
    
    For Fee surcharges, the Product field is required. The **Tax Treatment** field isn't applicable to fees and must be left empty.
8. Select **Configure** from the dropdown menu for the surcharge.
9. On the Create New Rule screen, select **Add Attribute** in the Conditions section.
10. Add details about the attribute value to apply the surcharge to.
11. Save your changes.

The system auto-populates the Pricing Procedure Variable field with a read-only value that combines the product code and surcharge name (for example, `autoSilver__NY Fee`). The calculated surcharge amount is stored in the pricing procedure context in a variable whose name is the value of the Pricing Procedure Variable field.