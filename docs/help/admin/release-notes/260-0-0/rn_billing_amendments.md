---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76a1b63d86e35492172b306cf287c40d2d9ce78a151951b25512230ff1694398
title: Billing Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_amendments.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 150d4ce2bedd1fab39a74c4f69fd6c9d6ba818168c659cc77eed0339fcbba976
description: Maintain accurate billing schedules during rollbacks, term or price changes, product swaps, and line-level date updates. Align billing schedules with changes to future-dated orders and quotes, and generate precise billing for multiple ramp deals.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Billing Amendments

Maintain accurate billing schedules during rollbacks, term or price changes, product swaps, and line-level date updates. Align billing schedules with changes to future-dated orders and quotes, and generate precise billing for multiple ramp deals.

- **[Align Billing Dates with Order Item Detail and Quote Line Detail Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dates_from_qlid_oid.htm&release=260&type=5)**  
    Get precise billing for orders and quotes that have multiple start and end periods. Billing prioritizes the start and end dates found on Quote Line Detail and Order Item Detail records. If no dates are specified on the detail records, then Billing uses the dates from the parent order or quote item.
- **[Align Billing with Subscription Term Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_change_end_dates.htm&release=260&type=5)**  
    Generate precise billing schedules automatically when your customer extends or shortens a subscription term during an amendment. Keep billing in sync with revised contractual terms by aligning billing schedules with the updated start and end dates on the order product.
- **[Align Billing with Changes to Future-Dated Orders and Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_arc_before_fdo.htm&release=260&type=5)**  
    Support dynamic customer needs by processing billing for amendments and renewals that occur before a scheduled future-dated order or quote. Get accurate billing schedules for the amended or renewed assets under termed, evergreen, and one-time products. Ensure alignment with future billing periods and eliminate the need for manual reconciliation.
- **[Capture Accurate Billable Amounts After Rollbacks](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_capture_accurate_billable_amounts_after_rollbacks.htm&release=260&type=5)**  
    Update billing schedules automatically when customers roll back a future-dated amendment, renewal, or cancellation. The rollback adds adjusting billing schedules to negate the previous change, ensuring that the schedule shows the correct view of what to bill next. Maintain accurate billing and a clean, reliable schedule history without manual corrections.
- **[Generate Precise Billing for Multiple Ramp Deals](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_precise_billing_for_multiple_ramp_deals.htm&release=260&type=5)**  
    Extend group ramps to support multiple billing schedules with accuracy and consistency. For each product ramp ID in a ramp deal, Billing creates a billing schedule group. For every segment in the product ramp schedule, Billing creates a billing schedule in the billing schedule group to represent the group’s ramping and timeline. Support accurate billing for independent ramp schedule groups across mixed asset types while keeping multi-asset amendments consistent.
- **[Maintain Billing Accuracy During Price Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_price.htm&release=260&type=5)**  
    Automatically update billing amounts to reflect any changes in product pricing. Generate accurate billing schedules and invoices that capture any increase or decrease in the prices of termed, evergreen, or one-time product subscriptions.
- **[Ensure Billing Accuracy During Product Swaps](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_swaps.htm&release=260&type=5)**  
    Ensure billing accuracy when you swap one-time, evergreen, termed, and bundled products. Get auto-generated billing schedules for the products that are swapped out and swapped in.