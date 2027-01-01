---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7ed5c1c2841396e819d9bf9b0aeba59240b733f9b43b56ec5f1ded18dedcd63
title: Set Up Automotive Cloud and Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_insurance_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_insurance_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ec838773f28eb6d4962c01c5e6a87f8edd7fe71faca227f1960fc13a6195131
description: Set up Automotive Cloud and Insurance with Digital Insurance 2.0.
products:
  - Automotive
release: "264"
---
# Set Up Automotive Cloud and Insurance

Set up Automotive Cloud and Insurance with Digital Insurance 2.0.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Automotive Cloud Add-on License</td></tr></tbody></table>

## Assign Permission Sets to Users

Assign permission sets that match each user's role.

 
| Capability | Required Add-On Licenses |
| --- | --- |
| Insurance Design Time Users | Digital Insurance Product Administration Manager, Digital Insurance Policy Administration, Product Catalog Management Designer, Product Configurator, Product Configuration Rules Designer, Rule Engine Designer, Salesforce Pricing Admin, Salesforce Pricing Design Time User |
| Insurance Runtime Users | Digital Insurance Product Administration Runtime, Product Catalog Management Viewer, Rule Engine Runtime, Price and Tax Calculation for Quoting, Place Order API, Policy Admin API |
| Automotive Users | Automotive Foundation User, Automotive Dealer Essentials, Automotive Scheduler, Claims Management Foundation, Context Service Admin, Context Service Runtime |

## Build an Automotive Insurance Product

Configure a sell-able Automotive insurance product within Product Catalog Management.

1. [Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&type=5&language=en_US) named **Automotive** with the Automotive insurance attributes your business uses.
2. [Create the Automotive insurance products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US) that inherit from the Automotive classification.
3. [Add a Coverage product group](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&type=5&language=en_US) with the coverages you sell, such as Bodily Injury & Property Damage, Collision, Medical Payments, and Comprehensive.
    
    Add product-selling-model options to make the product available for sale. For example, One Time.
4. [Create configuration rules](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_configuration_rule.htm&type=5&language=en_US) to enforce coverage requirements. For example, auto-add the comprehensive coverage when a 2020-or-older SUV is selected.

## Build an Automotive Insurance Product

Sales users build an auto insurance quote against an existing customer Account and Asset.

1. [Create a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_quote_configurator.htm&type=5&language=en_US) linked to an Opportunity and Account.
    1. Add the Automotive insurance bundle product created in the previous task as a quote line item.
    2. Open the configurator and select the insured **Asset**.
        
        The configurator pulls vehicle attributes from the Asset's related Vehicle record into the quote summary.
    3. Choose coverages and limits.
    4. Update prices, then save the quote.
2. Progress it through the approval flow.
3. Click **Issue Policy** from the quote.
    
    An Insurance Policy is created and one or more Insurance Policy Asset records linked to the insured Asset.

## Considerations

- The Internal Reserve Mode field on Claim Coverage is required for insurance claims but isn't populated by Automotive Cloud claim flows.
- A renewed policy's effective-from date must be after the original policy's effective-to date.
- Make sure Asset records exist and are linked 1:1 to the corresponding Vehicle records. The insurance quote configurator depends on this relationship to populate vehicle attributes.