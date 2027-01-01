---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312d7c3662690fb24be40bc7c9492452763e42b8fba48e486eb0335902972c34
title: Create Qualification Rule Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_qual_rule_for_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_qual_rule_for_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c82b72a47b6a4e7dbe011218abc86e62c614dad8181864cf2ea8545e3669fdb
description: Create criteria using field data on your chosen Salesforce object that you want to use for qualification rules. The object can be one that you create, or one of the included qualification or disqualification objects.
products:
  - Revenue Cloud
release: "264"
---
# Create Qualification Rule Criteria

Create criteria using field data on your chosen Salesforce object that you want to use for qualification rules. The object can be one that you create, or one of the included qualification or disqualification objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88089e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88089e57 ">To create a qualification rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88089e57 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>

        </tbody>
      </table>

To help illustrate how qualification rule criteria works, let's use an example. Imagine that we need to restrict sales of a certain chemical called PEST-1X to customers in California. We can use the Billing State field on the Account object as the qualification rule.

Therefore, we need a field for Billing State on our evaluation object. We can use the Product Disqualification object that's already included in our org.

## Create the Product Disqualification Field

To create the custom field for Billing State on the Product Disqualification object:

1. Go to the Object Manager in Setup.
2. Find the Product Disqualification object.
3. Create a new text field called BillingState.
4. Set field visibility for your profiles and select a page layout to display the field.
5. Save your changes.

Now that you have a field to record your criteria, you must create Product Disqualification records for each product that you want to include in the rule evaluation.

## Create a Product Disqualification Record

To create a Product Disqualification record to use in the rule evaluation:

1. Open the App Launcher and find Product Disqualifications.
2. Click **New**, and enter this field data:
    1. Enter a product you wish to use in the Product field.
        
        In our example scenario, you would enter PEST-1X.
    2. For Effective Date, enter the current date.
    3. For Effective To, eneter a date in the future.
    4. Enter CA for the BillingState.
3. Save the record.

You now have a product disqualification record ready to use in your qualification rule. This record is referenced by the qualification rule decision table.