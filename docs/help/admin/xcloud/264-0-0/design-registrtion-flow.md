---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c2e8b2aed8a8599c75914ab2a314ec9326c6add2d11117a36cc647c2741d274
title: Design Registration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/design-registrtion-flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.design-registrtion-flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba7a0a9011f50f3016af10607d2b6c97ad452ce2e8ab445db7ec401138d1864
description: Enable partners to submit new design registrations efficiently, while making sure that all relevant records, such as indirect deal partners and product line items, are captured accurately.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Design Registration Flow

Enable partners to submit new design registrations efficiently, while making sure that all relevant records, such as indirect deal partners and product line items, are captured accurately.

## Flow Summary

- Validate Standard Price Book Availability Checks for the presence of an active standard price book
- Displays an error if none is found, stopping the flow
- Register Design Details Captures customer account details such as name, company, contact, and website
- Add Indirect Partners Allows users to declare one or more indirect partners involved in the opportunity
- Select Products Lists all active products from the standard price book Supports validation for a maximum of 50 products
- Review Selected Products Displays a summary of all selected items for final confirmation
- Create Lead and Associated Records Creates a lead record based on the provided customer and product details
- Creates deal indirect partner records
- Creates lead line items for each selected product
- Error Handling & Rollback Displays error messages for failures in record creation
- Includes rollback actions for partial or failed processes to maintain data integrity
- Success Confirmation Displays a success message once all records are created successfully.

Best Practices to execute

- Make sure that the Standard Price Book is active and assigned.
- Limit product selection to a maximum of 50 to avoid validation errors.
- Validate all mandatory fields before flow submission.