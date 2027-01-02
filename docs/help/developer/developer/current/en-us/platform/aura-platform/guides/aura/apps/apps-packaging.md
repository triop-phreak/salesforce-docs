---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5181d23970ee615b0ef1aae377c9ebc0bc79d771279e95b0b7ccb11333d9770
title: Distributing Applications and Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apps/apps-packaging.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fabaeab43e80223eaed07201e1568b2f10ac3a1811bedff7741be941c00338eb
products:
  - Salesforce Platform
---

# Distributing Applications and Components

As an ISV or Salesforce partner, you can package and distribute applications and components to other Salesforce users and organizations, including those outside your company.

Publish applications and components to and install them from AppExchange.

A managed package ensures that your application and other resources are fully upgradeable. To create and work with managed packages, you must register a namespace prefix. A managed package includes your namespace prefix in the component names and prevents naming conflicts in an installer’s organization. After a managed package is released, the application or component names are locked, but the package developer can still edit these attributes.

-   API Version
-   Description
-   Label
-   Language
-   Markup

-   **[Apex Class Considerations for Packages](https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging-apex.md)**  


    Keep these considerations in mind when you develop Apex classes for packages.

-   **[Adding Aura Components to Managed Packages](https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging-add-components.md)**  


    Add an Aura component to a managed package from a package detail page in Setup.

-   **[Deleting Aura Components from Managed Packages](https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging-delete-components.md)**  


    After you’ve released a managed package, you may decide to refactor the package and delete an Aura component. It’s your responsibility to educate your customers about the potential impact from any components you delete. In the Release Notes for your upgraded package, list all custom components you’ve deleted and notify customers of any necessary actions.


**See Also**  


-   [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm)
-   [First-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/sharing_apps.htm)
-   [Testing Your Apex Code](https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging-tests.md)

