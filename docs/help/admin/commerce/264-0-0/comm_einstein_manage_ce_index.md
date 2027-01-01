---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a77002d646e91a39be1f46c42211ab449b92badb004c844bf9433bf2cf071e7
title: Reindex Commerce Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_einstein_manage_ce_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_manage_ce_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e900938e698a7ab2b376526c4cbc5163d6a4dbd273f38186972115a49b5cfe
description: Changes to your store’s product catalog are automatically sent to Commerce Einstein every 7 days, but you can manually reindex after making changes. Reindexing can take up to 24 hours to complete.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Reindex Commerce Einstein

Changes to your store’s product catalog are automatically sent to Commerce Einstein every 7 days, but you can manually reindex after making changes. Reindexing can take up to 24 hours to complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These changes require rebuilding the Commerce Einstein index before they’re available to shoppers:

- Updating products in the store’s catalog
- Changing the category hierarchy structure
- Adding or removing categories from the category hierarchy structure
- Updating category names
- Adding or updating the products in an entitlement policy
- Changing the geolocation of your organization
- Removing or changing the name of a custom field on the Product2 object

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**, and then click **Commerce Einstein**.
3. In the Commerce Einstein section, click **Reindex**.
    
    A message appears under the status bar to indicate that the reindex process has started.

#### See Also

- [Create a Catalog and Assign It to a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_catalog_create_assign.htm&release=264.0.0&type=5 "Before you can make products available to buyers and shoppers, your B2B Commerce store must have a catalog. A catalog is the entire collection of products that you offer through your store. When you create a store, a default catalog is assigned to the store. You can use the default catalog or assign a different catalog to the store. You can assign a catalog to more than one store, but a store can have only one catalog at a time.")
- [What Is Commerce Einstein?](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_what_is.htm&release=264.0.0&type=5 "Commerce Einstein provides AI-powered merchandising tools to enhance the shopper experience.")
- [Commerce Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_einstein.htm&release=264.0.0&type=5 "Commerce Einstein uses AI to automate tasks and personalize customer shopping experiences.")
- [Einstein Recommendations Component (LWR) for D2C Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_component.htm&release=264.0.0&type=5 "The Einstein Recommendations component personalizes the shopping experience and reduces the manual effort required to drive product discovery on your storefront.")