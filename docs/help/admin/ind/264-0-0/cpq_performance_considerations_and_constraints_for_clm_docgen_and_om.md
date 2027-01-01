---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c4e98c5134905c6c0b14cd84e4ad5028febc185e2e234de8bcd695d77a9f4e4
title: Performance Considerations and Constraints for CLM, DocGen, and OM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cpq_performance_considerations_and_constraints_for_clm_docgen_and_om.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cpq_performance_considerations_and_constraints_for_clm_docgen_and_om.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3735fdb895b1c837db5cabbb12dbcda64513ff7966673b5d79d56c1ca1b97faa
description: Review these considerations and limitations for Contract Lifecycle Management
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Performance Considerations and Constraints for CLM, DocGen, and OM

Review these considerations and limitations for Contract Lifecycle Management

## Contract Lifecycle Management

- Web Template Limitations
- Salesforce provides a feature to generate a Microsoft Word file with .docx file extension from a HTML document. Only a subset of HTML tags are supported for conversion.
- Only a three-level hierarchy of embedded web document templates is reliably-supported, and this includes the top level parent template.
- Chart-generation and dynamic-insertion of images is not supported.
- In online-generation mode, documents with up to 200 line items can be reliably-generated, assuming each line item displays five columns.
- In batch-generation mode, documents with up to 3,000 line items can be reliably-generated, assuming each line item displays five columns.
- Batch-generation of a document only downloads the document to Microsoft Word format.

## Vlocity for Microsoft Word Templates with .docx File Extensions Limitations

- Chart-generation and dynamic-insertion of images and hyperlinks is not supported.
- A maximum of 3,000 line items items can be reliably-generated using custom-class mapping documents.
- Does not support generation of documents in batch mode.

## Document Generation

Review considerations and limitations related to Document Generation.

Server-Side Document Generation Limitations

- Size limit: You can submit up to 1000 requests per hour per org for one MB sized documents.
- Content Version daily limit: The generated documents are stored in Salesforce Content. Each org type has a daily limit (per 24 hours) on how many .docx and .pdf documents can be generated and stored. For more information, see Content Version Limit.
- File Storage limit: The org's file storage limit is calculated by a base allocation based on your Salesforce org edition plus a per-user allocation multiplied by the number of standard licensed users in the organization. For more information, see File Storage Limit.

- Client-Side Document Generation Limitations
- Content Version daily limit: The generated documents are stored in Salesforce Content. Each org type has a daily limit (per 24 hours) on how many .docx and .pdf documents that you can generate and store. For more information, see Content Version Limit.
- File Storage limit: The org's file storage limit is calculated by a base allocation based on your Salesforce org edition plus a per-user allocation multiplied by the number of standard licensed users in the organization. For more information, see File Storage Limit.

## Order Management Standard

Industries Order Management is a fully Salesforce-hosted application.

To avoid deployment problems and any degradation in service quality, we recommend that the runtime load (i.e. number of orders processed in your org per hour, and corresponding complexities) not exceed the limits listed below. If your growing deployment needs to support more orders per hour, contact your Salesforce account representative to learn how Salesforce can scale to meet your demands.

All new Salesforce environments come with a default set of Platform Events and Asynchronous Apex Callouts. These resources are shared across all applications in the Salesforce environment. Industries OM makes use of both Platform Events and Asynchronous Apex Callouts to improve the overall performance of fulfillment. To achieve the volumes listed in the table below, customers may need to purchase additional Platform Events and Asynchronous Apex Callout licenses beyond the default allocations.

For information about Platform Events with Industries OM, see _OM Standard: Platform Events for Orchestration_.

Fulfillment throughput will vary depending on the number of commercial line items, Fulfillment Request Lines generated during decomposition, order hierarchy, number of attributes, complexity of orchestration plans, and whether synchronous or asynchronous order submission is employed. Order Decomposition is a highly complex operation. To ensure that Salesforce governor limits are not exceeded we recommend keeping the combined number of OLIs and FRLs under 100. Note however that the actual number may vary depending on the number of attributes, complexity of the orchestration plan, and the type of order submission mechanism used (synchronous vs. asynchronous).

This table highlights the approximate scalability of Industries Order Management for two different complexity models and the resources required for each when using Platform Events mode:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"> <col style="width:11.11111111111111%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Commercial Model: Products (Root / OLI)</td><td class="slds-cell-wrap" style="vertical-align:top;">Technical Model: Attributes per Product</td><td class="slds-cell-wrap" style="vertical-align:top;">Orchestration: FRLs</td><td class="slds-cell-wrap" style="vertical-align:top;">Orchestration: Attrs per Product</td><td class="slds-cell-wrap" style="vertical-align:top;">Orchestration: Total tasks / Callouts and autotasks</td><td class="slds-cell-wrap" style="vertical-align:top;">Throughput: Peak Orders per Hour</td><td class="slds-cell-wrap" style="vertical-align:top;">Throughput: Avg Orders per Day</td><td class="slds-cell-wrap" style="vertical-align:top;">Resource Consumption: Platform Events per Day</td><td class="slds-cell-wrap" style="vertical-align:top;">Resource Consumption: Async Apex Callouts per Day</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1 / 5</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">11 / 4</td><td class="slds-cell-wrap" style="vertical-align:top;">30,000</td><td class="slds-cell-wrap" style="vertical-align:top;">150,000</td><td class="slds-cell-wrap" style="vertical-align:top;">600,000</td><td class="slds-cell-wrap" style="vertical-align:top;">600,000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1 / 15</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">13 / 6</td><td class="slds-cell-wrap" style="vertical-align:top;">20,000</td><td class="slds-cell-wrap" style="vertical-align:top;">100,000</td><td class="slds-cell-wrap" style="vertical-align:top;">600,000</td><td class="slds-cell-wrap" style="vertical-align:top;">600,000</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The limits listed in the above tables are not hard limits. Salesforce tests Order Management to higher levels of throughput to ensure that unexpectedly high peaks are handled gracefully by the service. However, stated limits may be lower as a result of product model complexity, system configuration, overall system load, or other system issues. Industries Order Management consumes from the shared resources in your Salesforce organization. Other processing may reduce your ability to achieve the stated limits. Customers must test their configuration of OM with a realistic production background load to determine their estimated performance and scalability.

Customers are responsible for ensuring that an adequate amount of Platform Events and Asynchronous Apex Events are available for appropriate operation of the Order Management functions. For more information about Platform Events, see Platform Events Developers Guide. For more information about asynchronous Apex Events see Apex Transactions and Governor Limits.

Orchestration plans containing large numbers of orchestration items (for example, more than 80) are not recommended and may adversely affect order submission and orchestration performance. This recommendation applies to all order types, including regular orders, MACD, and supplemental orders (which often generate large orchestration plans). The recommended number of orchestration items is sometimes lower, depending on product model complexity, usage of complex conditions in scenarios and other factors. Consider using asynchronous order submission as a possible mitigation measure: OM Standard: Optimize Large Order Submission with OrderSubmitMode.

Recommendations for Configuring Assignment Rules

To maintain optimal performance and prevent exceeding limits, adhere to these guidelines when configuring assignment rules:

- Single Ready Manual Task: After the completion of an item, if a single manual task becomes Ready (meaning all dependencies are satisfied and conditions are met), Salesforce recommends that you configure a maximum of 15 assignment rules. These rules are evaluated to assign the task to a user or a queue without further evaluation.
- Multiple Ready Manual Tasks: If, after the completion of an item, multiple manual tasks simultaneously become Ready (all dependencies completed and conditions met), Salesforce recommends that the total number of Assignment Rules across all these tasks doesn't exceed 15. These rules determine the assignment of tasks to a user or a queue without additional evaluation. If you're configuring more than 15 assignment rules, consider designing your orchestration process to execute these manual tasks sequentially (with dependencies), with up to 15 assignment rules each.

To avoid hitting Salesforce resource limitations during orchestration, ensure that the maximum number of simultaneous callouts does not exceed 10. Callouts in excess of 10 should be staggered to avoid encountering these limits.

- Additional Notes
- Synchronous order submission has been used for these tests.
- Additional Async Apex callouts and Platform Events are consumed when fulfillment system level retries occur. These tests assume all callouts were successful on the initial interaction.
- Each additional Callout or Autotask instance introduced into the orchestration plan will consume an additional Platform Event and an additional Async Apex callout.
- All testing has been done using JSONAttribute v2. For additional information, see: JSONAttribute v2 Schema Upgrade Considerations.
- A 1.5 second average Fulfillment System latency was introduced for these tests.

## Salesforce Platform

Applications that are deployed to the Salesforce platform are subject to Salesforce limitations. Refer to Salesforce documentation for an enumeration of these limitations.