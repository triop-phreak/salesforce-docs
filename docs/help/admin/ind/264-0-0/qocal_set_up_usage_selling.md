---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f63096a58ede25005a05084ef9a33b59eb69e89e8c503b5fd98c22943766e30
title: Set Up Usage Selling in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_usage_selling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_selling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f18a66c43fe30a4cf71b97adffbd25a64bd6baab7aa86ceafba1dc23b0fe726
description: Before you begin selling usage-based products and services, make sure that you’ve completed the required set up. You must define usage products, resources, and the grants, commitments, and entitlements offered with the products. Define policies that govern these products and services. Then, set up rates for each of these products and services.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Usage Selling in Revenue Cloud

Before you begin selling usage-based products and services, make sure that you’ve completed the required set up. You must define usage products, resources, and the grants, commitments, and entitlements offered with the products. Define policies that govern these products and services. Then, set up rates for each of these products and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

- **[Set Up Usage-Based Product and Services](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_product_and_services.htm&release=264.0.0&type=5)**  
    The first step to sell usage-based products is to set up the product structure, its resources, and setting up the grants provided with the sellable product.
- **[Set Up Rates for Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.qocal_understand_usage_selling_rate_cards.htm&release=264.0.0&type=5)**  
    When you sell a usage-based product, the rate definitions and the rating discovery procedure that you set up in rate management retrieves the rate for these products. These rates are available with the product details when you browse the product catalog.
- **[Set Up the Default Usage Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_rating.htm&release=264.0.0&type=5)**  
    The final net rate of a usage source is calculated based on the default value specified for usage rating discovery procedure in Revenue Cloud.
- **[Add Usage Components to Usage Object Record Pages](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_asset_record_page_for_usage_selling.htm&release=264.0.0&type=5)**  
    To track consumption, rates, and grant balances, you can use a consolidated view for an object record page. You can also clone the view for your objects in a different app, such as Rate Management.
- **[Create and Add Custom Fields for Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.qocal_add_custom_fields_for_usage_based_products.htm&release=264.0.0&type=5)**  
    Ensure that your custom fields are visible to users during sales transactions. By default, custom fields aren’t visible on the quote creation, manage usage resource, and asset pages.
- **[Configure Record Sharing and Sharing Rules for Usage Selling](https://help.salesforce.com/s/articleView?id=ind.qocal_usageselling_record_sharing_settings.htm&release=264.0.0&type=5)**  
    For users to access the data created by usage designers or catalog admins, Setup record sharing for all usage-related objects. This configuration is crucial for the seamless execution of usage selling processes within Salesforce.