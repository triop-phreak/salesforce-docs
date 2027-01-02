---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1328c64e64a1ce00d94011bb6a29eaf3934af6003b6e090fb91504fee4a625f5
title: Store and Experience Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-store-and-experience-metadata.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-store-and-experience-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f1db018ed687864e793056d4b591e728dd98c14323ce7dda45cfdb2ea1332eb
products:
  - B2B Commerce
---
# Store and Experience Metadata

A B2B Commerce store has both store metadata and Experience Bundle metadata. The store metadata defines the functionality, and the Experience Bundle metadata defines the store’s look and feel and navigation. When deploying metadata from a Salesforce B2B source org to a target org, deploy the store metadata before deploying the Experience Bundle metadata.
The store metadata defines the structure and behavior of your B2B store.

- The experience layer often depends on the underlying store metadata. By deploying the store metadata first, you can perform tests to make sure that all the business processes and data models work as expected in the new environment and avoid errors when layering on the user interface and user experience component metadata.

## Commerce Metadata Files

The metadata files are organized in the `force-app` directory of your Salesforce project and have distinct file extensions to identify them.

- Directory structure–Metadata files are organized into folders based on their type. For example:

  `- force-app/main/default/objects/` for custom objects

  `- force-app/main/default/classes/` for Apex classes

  `- force-app/main/default/experiences/` for Experience Cloud sites

- File extensions–The metadata file extensions indicate their type. Some common extensions include:

  `- .object-meta.xml` for custom objects

  `- .cls and .cls-meta.xml` for Apex classes

  `- .site-meta.xml` for Experience Cloud sites

- Naming conventions–Metadata files often follow a naming convention that includes the name of the component and the type of metadata. For example:

      ` - Account.object-meta.xml` for the Account object metadata

      ` - MyCustomClass.cls and MyCustomClass.cls-meta.xml` for an Apex class named MyCustomClass

      ` - MyExperience.site-meta.xml` for an Experience Cloud site named MyExperience

  Here’s a sample directory structure:

          `force-app/`

          `└── main/`

          ` └── default/`

          ` ├── objects/`

          ` │ └── Account.object-meta.xml`

          ` ├── classes/`

          ` │ ├── MyCustomClass.cls`

          ` │ └── MyCustomClass.cls-meta.xml`

          ` └── experiences/`

          ` └── MyExperience.site-meta.xml`

  By following these conventions, you can easily identify and locate metadata files within the `force-app` directory.
