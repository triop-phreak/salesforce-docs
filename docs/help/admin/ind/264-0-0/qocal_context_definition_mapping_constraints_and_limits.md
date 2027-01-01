---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 213fe6d88d4de461cc4df2cc174d11b84e62b78c92452e644adcd294fd042396
title: Context Definition Mapping Constraints and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_context_definition_mapping_constraints_and_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_context_definition_mapping_constraints_and_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67faac1fcfe4e8899d6db1777517a260f319104938968e011d92eb13b2e98425
description: Review these platform constraints and mapping rules before extending a context definition or mapping custom fields. Violating these rules can cause silent data loss or runtime errors during the quoting, ordering, and renewal processes.
products:
  - Revenue Cloud
release: "264"
---
# Context Definition Mapping Constraints and Limits

Review these platform constraints and mapping rules before extending a context definition or mapping custom fields. Violating these rules can cause silent data loss or runtime errors during the quoting, ordering, and renewal processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

  
| Rule or Constraint | Requirement | Impact if Overridden |
| --- | --- | --- |
| Standard definition immutability | Extend standard context definitions, such as Sales Transaction context definition, before making edits. Standard definitions are read-only. | You can’t save custom attributes or mappings directly on the base definition. |
| Per-node attribute limit | Verify existing attribute counts on the target node before adding custom fields so you stay within the platform cap. For more information, see [Context Service Limits](https://help.salesforce.com/s/articleView?id=ind.context_service_limits.htm&language=en_US). | Adding attributes beyond the node cap is blocked or causes activation errors. |
| 3-level mapping depth limit | Keep context node hierarchies to a maximum of 3 levels. | Populating this field blocks child node attributes, such as AssetStatePeriod, from populating. |
| Parent Asset node mapping | Leave the Mapped Context Node field blank on the parent Asset node. | Populating this field blocks child node attributes, such as AssetStatePeriod, from populating. |
| Mapping direction | Set the mapping direction to Input, Output, or Input and Output based on how the target process reads or writes the field. See step 8 in [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US). | Fields appear read-only in the application or fail to pass values between transaction steps. |
| System ID fields | Don’t create custom mappings for system ID fields, such as Opportunity Line Item Id, in Sales Transaction context definition extensions. | Overriding system IDs prevents Opportunity Line Items from being created or updated when cloning ramped segments. |
| Quote and Order mapping symmetry | Map any custom attribute used in renewals or order conversion in both QuoteEntitiesMapping and OrderEntitiesMapping. | Missing mappings trigger a processing error when retrieving data for the SalesTransactionExt context definition. |