---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60ae91e7e862de53d321e858bd2fd406ff8f4e4fc138951bac86eae916b21c61
title: B2B Store Setup Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_store_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b088c89baddd34c368ea8e2901000c6cebfba33cb48f048a731ce07e31884f1f
description: The Commerce Setup Assistant and the Store Setup Assistant work together to create a guided path for store creation. This path is simplified to get you up and selling as fast as possible. However, you can customize a store for your specific needs by configuring locales, languages, and currencies. If you haven’t configured these before creating your store, only the default options configured for your Salesforce org show. You can update these values after creating your store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Store Setup Considerations

The Commerce Setup Assistant and the Store Setup Assistant work together to create a guided path for store creation. This path is simplified to get you up and selling as fast as possible. However, you can customize a store for your specific needs by configuring locales, languages, and currencies. If you haven’t configured these before creating your store, only the default options configured for your Salesforce org show. You can update these values after creating your store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Locale Information

To configure the list of available countries, see [Enable State and Country Picklists](https://help.salesforce.com/s/articleView?id=commerce.commerce_picklists.htm&release=264.0.0&type=5 "Stores based on the LWR (Lighting Web Runtime) template accept only ISO codes for country and state or province. To minimize user entry errors, we recommend enabling state and country picklists, so that users select values from a list instead of typing them in. The picklists ensure that ISO codes are used consistently throughout the entire organization.").

Configure additional languages in the [Translation Workbench](https://help.salesforce.com/s/articleView?id=commerce.comm_translation_workbench.htm&type=5&language=en_US). When you create a store using the Commerce Setup Assistant, the default language that you selected becomes the default language in Experience Builder. If you change the default language later, you can manually update the default language in Experience Builder.

The currencies available at store creation are the currencies that are enabled in your org. See [Enable Currencies](https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&type=5&language=en_US).

## Site and URL Naming Conventions

Consider these best practices for your store's name and URL.

- If you’re creating more than one selling channel, differentiate the beginning of each name by business unit, region, or other distinction.
- Users can see up to 32 characters of the name in the global header dropdown menu.
- The URL for your store is a string added to your Salesforce domain name for digital experiences. For example, if your domain is MyDomainName.my.site.com, and you enter jewelry in the URL field, your store URL is MyDomainName.my.site.com/jewelry.

You can also [create a custom URL](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_url.htm&release=264.0.0&type=5 "The default URL for a Commerce store includes a temporary path you specified when creating the store. The default URL is suitable for testing pre-production stores during development. However, before you launch a B2B store created with an LWR template into live production, we recommend that you configure a custom URL for the store. Associate the custom URL with a custom domain served by the Salesforce CDN, with Cloudflare as the CDN partner. For B2B stores created with an Aura template, a custom URL is optional. However, we recommend using a custom domain and corresponding CDN if broad access and high security are required.").

## Default Entities

After you finish the guided store setup, your store is created with these default entities.

- A store catalog with one product category
- A store buyer group with an entitlement policy
- A store price book and store strikethrough price book
- An enhanced CMS workspace and a public channel that connects the store to that CMS workspace

You can create and assign different records, but you can’t delete the default entities, except for the product category.

If something goes wrong during store creation, the default entities aren't created and you must create them manually.

#### See Also

- [Create a Buyer Group or Store Price Book for B2B Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_pricebooks.htm&release=264.0.0&type=5 "To display prices to your customers, create a buyer group or store price book. You can assign a price book to buyer groups, stores, or both, but you must have at least one. When you assign a price book to a store, any customer who can access the store is eligible for prices within that price book. When you assign a price book to a buyer group, the accounts associated with that buyer group are eligible for prices within that price book.")
- [Create a Catalog and Assign It to a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_catalog_create_assign.htm&release=264.0.0&type=5 "Before you can make products available to buyers and shoppers, your B2B Commerce store must have a catalog. A catalog is the entire collection of products that you offer through your store. When you create a store, a default catalog is assigned to the store. You can use the default catalog or assign a different catalog to the store. You can assign a catalog to more than one store, but a store can have only one catalog at a time.")
- [Create a CMS Workspace to Import Images to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_cms_workspace.htm&release=264.0.0&type=5 "When you use a CSV file to import images, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the import process.")
- [Commerce Store Setup Tasks](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_tasks.htm&release=264.0.0&type=5 "To get your store running, complete the guided tasks on the store home page. You can complete the recommended tasks after you activate your store.")
- [LWR and Aura Store Templates](https://help.salesforce.com/s/articleView?id=commerce.comm_lwr_aura_comps.htm&release=264.0.0&type=5 "Starting with Summer ’23, all new B2B stores are built on the Lightning Web Runtime (LWR) platform. Some B2B stores still use the Aura platform and, in some places, the Commerce App UI and documentation still refer to Aura features and components. If you’re using a new LWR store, you can ignore the Aura information.")
- [B2B Commerce Aura to LWR Migration Guide](https://developer.salesforce.com/docs/commerce/lwr-migration/guide)