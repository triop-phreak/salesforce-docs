---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b31b0a621ee903018b4ab4f3db9f793035751b3bb42949ef9c0f197869cfc31
title: Migrate Your Store
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/lwr-migration/guides/store-migration.md
canonical_url: https://developer.salesforce.com/docs/commerce/lwr-migration/guide/store-migration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e0d2b8f66df0bdc790fcb12b338a88c724439982cc3ffbecf881b289a7b4443
products:
  - B2B Commerce
---
# Migrate Your Store

After you create a store using the B2B Commerce (LWR) template, migrate your components and refactor them as necessary. If you invested in LWC, restructured data operations, and implemented wire adapters, you have minimal work to do before your new store is up and running.

1. **Copy Aura components to a new space.** [Create an SFDX project](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_create_sample_lwc_project.htm) and add your Aura component files. A separate project space makes it easier to refactor and change components for LWR. This step also ensures that your existing B2B Commerce Aura store is preserved throughout the migration process.
2. **Replace Aura components with Lightning web components.** This process ideally involves a small number of top-level Aura components handling data access and a few Aura-specific functionalities. Replacement LWC wrappers have the same responsibilities and can use the same LWC child components. For further instruction, see the [Migrate from Aura to Lightning Web Components](https://trailhead.salesforce.com/en/content/learn/trails/migrate-from-aura-to-lightning-web-components) trail. Common changes include:
   1. Shift to wire adapters for data operations. Wire adapters provide easy access to Commerce Connect REST API data. For more information, see [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.data_wire_service).
   2. Convert metadata from Aura component design files to the js-meta.xml format of Lightning web components.
   3. Remove references to Aura-specific libraries and components.
   4. Revise nested component structure by consolidating data operations in top-level components and propagating information up component trees using events. This structure follows the data down, events up communication model of LWC.
3. **Adjust references to the Cart page.** To provide a more consistent experience, the Cart page changed from a record page in B2B Commerce Aura to a named page in LWR. As a result, you must update components using the [lightning/navigation library](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) to navigate the cart or generate links to it.

```
// Go to the Cart Page
navigate(this.navContext, {
    type: 'comm__namedPage',
    attributes: {
        name: 'Current_Cart',
    },
});
```

4. **Upgrade component branding and CSS (optional).** Running atop LWR, your B2B store supports more branding and override options using CSS custom properties. Custom components can use more brand-aware values to respond to global changes automatically, and they can more easily expose new customizations. To get started, see [How Branding Works in LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/brand_overview.htm).
5. **Migrate your B2B Commerce Aura store configuration.** Transfer metadata from your old B2B Commerce Aura store to your new LWR store by creating a change set and applying the store configuration. To complete this step, see [Migrate Your Store Configuration](https://help.salesforce.com/s/articleView?id=commerce.comm_migrate_store.htm&type=5&language=en_US).
6. **Deploy and publish your store.** After you update your store's components, deploy them from Visual Studio Code and place them in your store with Experience Builder. Before publishing your site from Experience Builder, click **Preview** to see how the storefront looks in a desktop browser window and on a mobile device.
