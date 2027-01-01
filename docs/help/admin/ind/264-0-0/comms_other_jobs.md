---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eee90491cd36f187d065e136f256ddca48a86b21c645190d9ca36b18e2de2cb1
title: Other CME Managed Package Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_other_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_other_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9c4dc193fda984dccda4868effc51ec77c9b38da22060f19d3c3577f1acadc1
description: This section describes other CME batch jobs that you can run using anonymous Apex code in the Developer Console.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Other CME Managed Package Jobs

This section describes other CME batch jobs that you can run using anonymous Apex code in the Developer Console.

You can use the EPC batch jobs to fix JSONAttributes and simple rule conditions. If you created the products and assigned attributes within the Vlocity Product Console, use EPCProductAttribJSONBatchJob. If you created the products and assigned attributes within the Aloha Products page, use FixProductAttribJSONBatchJob.

- **[EPC Product Attribute JSON](https://help.salesforce.com/s/articleView?id=ind.comms_epc_product_attribute_json.htm&release=264.0.0&type=5)**  
    This job regenerates the JSON Attribute fields for products managed through Vlocity Product Console. For products that are managed in Product Console, you can run this batch job in case the JSONAttribute gets out-of-sync with the attributes that are assigned to the product.
- **[EPC Fix Compiled Attribute Override](https://help.salesforce.com/s/articleView?id=ind.comms_epc_fix_compiled_attribute_override.htm&release=264.0.0&type=5)**  
    This job corrects attribute record IDs after data migration when product attribute overrides are present on promotions. This job regenerates the JSONAttribute field on CompiledAttributeOverride records for attribute overrides (for products that have attribute overrides, this job regenerates all the JSONAttributes for those overrides).
- **[Fix Product Attribute JSON](https://help.salesforce.com/s/articleView?id=ind.comms_fix_product_attribute_json.htm&release=264.0.0&type=5)**  
    This job Regenerates the JSONAttribute fields for products managed through the Salesforce Classic interface, instead of Vlocity Product Console.
- **[EPC Create Context Dimension Batch Job](https://help.salesforce.com/s/articleView?id=ind.comms_epc_create_context_dimension_batch_job.htm&release=264.0.0&type=5)**  
    This job sets the Lookup to Context Dimension
- **[EPC Update Attribute Configurable Batch Job](https://help.salesforce.com/s/articleView?id=ind.comms_epc_update_attribute_configurable_batch_job.htm&release=264.0.0&type=5)**  
    This job sets the IsConfigurable\_\_c for products with attributes created prior to the use of the Product Console. For products that were created in legacy Salesforce Aloha page through the Attributes Setup component, the IsConfigurable\_\_c flag was used differently than it is in Product Console.