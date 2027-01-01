---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf701e40795703e423c6ed766c4f69c5553c87d4ce2209f13be28c7762e79057
title: Monitor the B2C Commerce Einstein Status Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_monitor_einstein_deployment_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_einstein_deployment_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aebe1bbeeb7b1aff2bb2cfd39d6321367e9c450a043d5639b147f75d82138d8
description: Check the status of your catalog and order deployments and verify the quality of your data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Monitor the B2C Commerce Einstein Status Dashboard

Check the status of your catalog and order deployments and verify the quality of your data.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Einstein Status Dashboard**.
2. Check the Einstein Status column.
    
    - Running—Einstein deployment and provisioning are in progress.
    - Error—A critical error occurred. Einstein recommendations aren't available until you resolve the error.
    - Warning—An informational warning. Einstein recommendations are functional and you can test them without resolving the warnings.
    - Info—Informational messages. No action is required.
    - Not Deployed—The site isn't configured for Einstein deployment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note For more information about specific error messages and warnings, see [B2C Commerce Einstein Status Dashboard Error and Warning Messages](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_self_service_support.htm&release=264.0.0&type=5 "Match an error or warning on the B2C Commerce Einstein Status Dashboard to the likely cause and the change to make.").
3. Check the Data Quality column to view a quality assessment of the data most recently deployed to Einstein.
    
    - Not Available—No catalog health data is available for the site.
    - Fair—The feed has no products, or more than 25% of the products in the feed are missing URLs, image URLs, inventory quantity, or a primary category.
    - Good—Health data is available, and for each of those fields, 25% or fewer of the products in the feed are missing a value.
    
    Click **Fair** or **Good** to open details, including these counts:
    
    - Products Without Image URLs
    - Products Without Inventory Quantity
    - Products Without URLs
    - Products Without Primary Category
    - Total Products
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Products Without Primary Category appears only when the catalog health data includes a count of products with no primary category.
4. In the Catalog Runs and Order Runs columns, review the date and time of the last run. When another run is scheduled, the column also shows Next Run: followed by a date and time.
    
    - Red error icon—The run failed.
    - Green check mark—The run succeeded.
    - Spinner—The run is in progress.
    - Dash—The run isn't scheduled.
    - No icon—The run is scheduled.

#### See Also

- [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&release=264.0.0&type=5 "Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.")
- [B2C Commerce Einstein Status Dashboard Error and Warning Messages](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_self_service_support.htm&release=264.0.0&type=5 "Match an error or warning on the B2C Commerce Einstein Status Dashboard to the likely cause and the change to make.")