---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5024266680f967db4be8a51d4185506ca7f3db2e38ff731747e9c20c35c10e44
title: Configuring Integration Dimension Meta
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-configuring-integration-dimension-meta.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-configuring-integration-dimension-meta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974c7c84c03651626f8bb6f5e3467078af411e9f014e1356a8f21fe969428927
products:
  - Consumer Goods
---

# Configuring Integration Dimension Meta

Create RTR report configuration records to export CSVs.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise** and **Unlimited** Editions that have Consumer Goods Cloud Trade Promotion Management enabled.|

There’s a object called RTR Report Configuration—`CGCloud_RTR_Report_Configuration__c`—available in your Salesforce org. You must create RTR report configuration records to export CSVs as they hold the dimension meta information for the integration export.

**note:** The user mapped to Calculation Result Export Processing Service should have access to the fields and objects configured in report dimensions. The TPM Calculation Result Export permission set provides access to product, account, promotion, tactic, and product part objects and fields. An administrator can assign the TPM Calculation Result Export permission set for this user and also provide access to the additional objects that are used in report dimensions.

For each dimension and sales org, you must create dimension meta as _RTR Report Configuration_ records:

-   Account Dimension
-   Promotion Dimension
-   Tactic Dimension
-   Product Dimension

**note:** When the dimension meta is created and configured, you must save and synchronize the dimension meta to Consumer Goods Cloud Processing Service.

-   **[Account Dimension](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-account-dimension.md)**  


    The account dimension for integration export must be configured for each sales org on which CSV exports is executed.

-   **[Promotion Dimension](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-promotion-dimension.md)**  


    You must configure the promotion dimension for integration export for each sales org on which CSV exports is executed.

-   **[Tactic Dimension](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-tactic-dimension.md)**  


    You must configure the tactic dimension for integration exports for each sales org on which CSV exports is executed.

-   **[Product Dimension](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-product-dimension.md)**  


    You must configure product dimension for integration export for each sales org on which CSV exports is executed.

-   **[Product Part Dimension](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-integration-product-part-dimension.md)**  


    To extract data at the Bill of Materials (BOM) component or product part level, configure Product Part Dimension for each sales org on which CSV exports are executed.

-   **[Configuration of Integration Meta Data](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-configuration-integration-meta.md)**  


    The integration meta configuration defines dimensions, export columns, filters, or conditions for CSV exports.


