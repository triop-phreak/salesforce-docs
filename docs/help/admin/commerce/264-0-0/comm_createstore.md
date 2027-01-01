---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82dbac0615bbebfffedc6f9c2ff10901825cdab187c4e5e343210658127768ce
title: Start Selling Online
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_createstore.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_createstore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bcc33d2c30cd32ad96cf6ee142fe70b809b36f958c629b35d2f90d16a699491
description: The store is where shoppers and buyers go to view, select, and purchase your products. We provide the Commerce Store template to get you started creating B2B stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Start Selling Online

The store is where shoppers and buyers go to view, select, and purchase your products. We provide the Commerce Store template to get you started creating B2B stores.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Commerce Store Setup Tasks](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_tasks.htm&release=264.0.0&type=5)**  
    To get your store running, complete the guided tasks on the store home page. You can complete the recommended tasks after you activate your store.
- **[B2B Store Setup Considerations](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_considerations.htm&release=264.0.0&type=5)**  
    The Commerce Setup Assistant and the Store Setup Assistant work together to create a guided path for store creation. This path is simplified to get you up and selling as fast as possible. However, you can customize a store for your specific needs by configuring locales, languages, and currencies. If you haven’t configured these before creating your store, only the default options configured for your Salesforce org show. You can update these values after creating your store.
- **[Enable State and Country Picklists for B2B Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.commerce_picklists.htm&release=264.0.0&type=5)**  
    Stores based on the LWR (Lighting Web Runtime) template accept only ISO codes for country and state or province. To minimize user entry errors, we recommend enabling state and country picklists, so that users select values from a list instead of typing them in. The picklists ensure that ISO codes are used consistently throughout the entire organization.
- **[Sharing Settings for a Commerce Reorder Portal](https://help.salesforce.com/s/articleView?id=commerce.comm_reorder_portal_sharing.htm&release=264.0.0&type=5)**  
    When a rep invites a contact to a reorder portal, the action creates order summary records for the context order and the past year of order records associated with the contact. Make sure that both the sales rep and reorder portal buyer have read access to these order summary records.
- **[Configure an Einstein Next Best Action Component for a Commerce Reorder Portal](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_reorder_nba.htm&release=264.0.0&type=5)**  
    After you set up a Commerce Reorder Portal, configure an Einstein Next Best Action component on the Order record page. Based on a recommendation from this component, a rep can invite a buyer to the portal.
- **[Add a B2B Store to an Existing Experience Cloud Site](https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&release=264.0.0&type=5)**  
    Reuse your Exprerience Cloud site’s domain, settings, branding, and styling to maintain a consistent look and feel. The site template, pages, components, and navigation stay the same. After you add the store, you can design your commerce experience using your commerce pages and components.
- **[Migrate a Nonenhanced LWR Commerce Store to a New Salesforce Org](https://help.salesforce.com/s/articleView?id=commerce.comm_migrate_nonlwrenhanced.htm&release=264.0.0&type=5)**  
    Starting in Winter ’24, all new stores are built on enhanced LWR sites. If you have a store built on a nonenhanced LWR site, you can migrate that store to production or to another org.