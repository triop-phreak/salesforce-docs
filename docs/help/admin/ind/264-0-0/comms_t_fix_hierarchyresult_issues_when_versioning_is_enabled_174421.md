---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37413b705227c18a5dc4db847c30e49076e0def6b2bdf2d0dacfb2b2b6776300
title: Fix HierarchyResult Issues When Versioning is Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_fix_hierarchyresult_issues_when_versioning_is_enabled_174421.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_fix_hierarchyresult_issues_when_versioning_is_enabled_174421.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735dc195d48cb2f46324e45ad8a99965eac67bbc919cc456456cc35a9849d8d2
description: When you create a product from the Product Console, you’re prompted to enter the effectivity dates of the product. For example - the effective date, selling start date, or selling end date. However, you aren't required to enter values for these fields in the Product Console. Due to this, you can create products with no effectivity dates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Fix HierarchyResult Issues When Versioning is Enabled

When you create a product from the Product Console, you’re prompted to enter the effectivity dates of the product. For example - the effective date, selling start date, or selling end date. However, you aren't required to enter values for these fields in the Product Console. Due to this, you can create products with no effectivity dates.

In orgs with versioning enabled, this can cause issues when creating hierarchyResult entries in the CachedAPIResponse table of the database. This is because the Digital Commerce APIs expect at least the version start or version end dates to be populated. In such situations, you may see failures when running the GetOfferDetails and BasketOperations API calls on these products.

You can fix this issue by running a database script to populate the version start dates. The script populates the version start date for products that meet the following criteria:

- Lifecycle status is set to Released.
- Version start date is null.
- Version end date is null.

Since the effective start dates and end dates are null, the script assumes that such products were always effective and sets the version start date to 01 Jan 1900.

1. Click the setup icon, then click **Developer Console**.
2. Click the Debug menu.
3. Click **Open Execute Anonymous Window**.
4. Enter this code snippet.
    
    ```
    // Must be less than or equal to 10000, which is the Salesforce governor limit
    Integer rowsLimit =9999;
    
    // this query fetches all such products whose LifeCycle status is "Released" but both Version Start and End dates set to NULL
    List<Product2> products = [select id from product2 where (vlocity_cmt__LifecycleStatus__c = 'Released') and (vlocity_cmt__VersionStartDateTime__c = null AND vlocity_cmt__VersionEndDateTime__c = null) LIMIT :rowsLimit];
    
    
    
    // the following loop iterates through each product and sets the Version Start Date to 01/01/1900
    for(Product2 product : products)
    {
        product.vlocity_cmt__VersionStartDateTime__c = Datetime.newInstance(1900, 01, 01, 0, 0, 0);
    }
    
    // updates all products in bulk
    update products;
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The rowsLimit integer must be less than or equal to 10000 to meet Salesforce governor limits. To update more than 10000 such products, run the script as many times as is required to update all products.
5. Click **Execute**.
6. Run maintenance jobs.
    
    - [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&language=en_US). Select **Delete Old Data**.
    - [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&language=en_US)
    - [Refresh Platform Cache (Full)](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache_full.htm&language=en_US)
7. Clear the CachedAPIResponse table entries and repopulate the table by running the [Populate API Cache](https://help.salesforce.com/s/articleView?id=ind.comms_populate_api_cache.htm&language=en_US) job.