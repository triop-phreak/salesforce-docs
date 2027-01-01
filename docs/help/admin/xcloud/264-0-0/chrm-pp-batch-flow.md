---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 477ecd926a2c41363afa20a77eec01801d24ace9d2fba7a0ab25040f84824076
title: Batch Update New Price for Price Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-pp-batch-flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-batch-flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb4cb199b9f4f48798a3a10c85ead21d2d911bab148e1113a178077a21f155b6
description: The Batch Update New Price for Price Protection flow automates the process of updating the new prices for Price Protection Execution Line Items in bulk to ensure that the latest pricing information is applied consistently across all relevant records, reducing manual effort and potential errors.
release: "264"
---
# Batch Update New Price for Price Protection

The Batch Update New Price for Price Protection flow automates the process of updating the new prices for Price Protection Execution Line Items in bulk to ensure that the latest pricing information is applied consistently across all relevant records, reducing manual effort and potential errors.

This flow utilizes the Get New Price for Product invocable action to retrieve updated pricing information. The retrieved prices are then applied to the relevant price protection line items through a bulk update operation.

Process Steps:

- Retrieve New Prices: The flow calls the Get New Price for Product action, which fetches the updated price and price type for each product.
- Validate Data: The system checks that all required parameters (such as PriceProtectionExecutionLineItemId, ProductId, and AccountId) are present and valid.
- Bulk Update Execution: The updated prices are applied in batches, ensuring efficient processing while adhering to the system’s batch size limits.
- Error Handling: If errors occur (e.g., missing required fields or exceeding batch limits), predefined error messages are triggered, guiding the user to correct the issue.