---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa1c2a698164ba3702064f8ba7a971f8adbf67a745d5d5156de2daa9f0bbe5b1
title: ExportDataUnitsConfiguration document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/exportdataunitsconfiguration.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/exportdataunitsconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d12e135aee8cad7224a5f6222004225c6c9073109c58fd20dcb479e6af15aac
products:
  - B2C Commerce
---
# ExportDataUnitsConfiguration document

Document representing a configuration for the data units which a site export needs to identify what exactly should be exported. All unit types (site specific, global, ...) which should be exported need to be set to ‘true‘. Units set to 'false' are simply ignored with this version and can also be skipped.

| Property                 | Type                                                                 | Constraints | Description                                                                                                             |
| :----------------------- | :------------------------------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------- |
| catalog_static_resources | Map[String, Boolean]                                                 |             | The Catalog Static Resources which should be exported. If "all":true is included, all available units will be exported. |
| catalogs                 | Map[String, Boolean]                                                 |             | The Catalogs which should be exported. If "all":true is included, all available units will be exported.                 |
| customer_lists           | Map[String, Boolean]                                                 |             | The Customer Lists which should be exported. If "all":true is included, all available units will be exported.           |
| global_data              | [ExportGlobalDataConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/exportglobaldataconfiguration.md)    |             | The Global Data which should be exported. If "all":true is set, all available units will be exported.                   |
| inventory_lists          | Map[String, Boolean]                                                 |             | The Inventory Lists which should be exported. If "all":true is included, all available units will be exported.          |
| libraries                | Map[String, Boolean]                                                 |             | The Libraries which should be exported. If "all":true is included, all available units will be exported.                |
| library_static_resources | Map[String, Boolean]                                                 |             | The Library Static Resources which should be exported. If "all":true is included, all available units will be exported. |
| price_books              | Map[String, Boolean]                                                 |             | The Price Books which should be exported. If "all":true is included, all available units will be exported.              |
| sites                    | Map[String, [ExportSitesConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/exportsitesconfiguration.md)] |             | The Sites which should be exported. If property "all" is assigned, all available sites will be exported.                |
