---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5297096f49da152dab3bbf97cf967f9d452646d2ac874ec88b56b44e9210663f
title: Migrate Targeting Data with Data Processing Engine (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_dpe_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9924a805c11a62948b338ab918956095f6d31b3532f233e3079882e1dfb78781
description: Streamline ad targeting migrations by replacing manual data loads and fragile custom scripts with built-in Data Processing Engine templates. These templates provide a standardized, automated way to export and import configurations across environments, ensuring data integrity while significantly reducing deployment time and manual effort.
products:
  - Media
release: "264"
---
# Migrate Targeting Data with Data Processing Engine (Beta)

Streamline ad targeting migrations by replacing manual data loads and fragile custom scripts with built-in Data Processing Engine templates. These templates provide a standardized, automated way to export and import configurations across environments, ensuring data integrity while significantly reducing deployment time and manual effort.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Media Targeting Data Migration with Data Processing Engine support is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

Salesforce provides on-demand core Data Processing Engine templates designed for small-to-medium data volumes. These templates focus specifically on targeting entities.

- **[CSV Header Files for Targeting Data Migration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe_csv.htm&release=264.0.0&type=5)**  
    Migrate your targeting data into Media Cloud by using two Data Processing Engine templates that handle the end-to-end setup of your targeting hierarchy. The first template, Create Media Targeting Categories, Segments And Values, imports your foundational targeting data by creating Ad Target Category, Ad Target Category Segment, and Ad Target Segment Value records from a single CSV file. When your targeting records exist in the org, the second template, Map Targeting With Product, Classification And Media Type, associates those records with your products, product classifications, and media types by creating Ad Available Target Segment, Ad Available Target Segment Value, and Ad Product Default Target Value records. Together, these templates eliminate the need for manual record creation and reduce the time required to set up complex targeting configurations for your media catalog.
- **[Targeting Data Import Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_mapping.htm&release=264.0.0&type=5)**  
    When the Data Processing Engine processes your CSV file, each column header maps to a specific field on a Salesforce object — either to create records with the specified values or to locate existing records by using lookup keys for establishing associations between targeting data, products, and classifications.
- **[Limitations and Guardrails for Targeting Data Migration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_limit_guardrails.htm&release=264.0.0&type=5)**  
    Understand the limitations, guardrails, and data association behavior when migrating targeting data using Data Processing Engine templates. Review this information before preparing your CSV files for import.
- **[Create an External Identifier for Media Targeting Migration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_ext_identifier.htm&release=264.0.0&type=5)**  
    To protect your data integrity during migration, create a unique external identifier field. Create this field on the Ad Available Target Segment object before you clone the mapping template.
- **[Configure and Import Media Targeting Data](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe.htm&release=264.0.0&type=5)**  
    To migrate your targeting data, clone the Data Processing Engine templates and import your CSV files. Because the import process is asynchronous, Salesforce sends a notification when the import is complete.