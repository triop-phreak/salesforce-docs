---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a44f41776c39e4a8116b898f54f37ca018b6f10392b8d48d81893bfb755a67f
title: Approve Discounts in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_approve_discounts_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_approve_discounts_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43844e2c6b472ba1ed50a840fa85b708eb96c97cd81bba6bb3fdd23722baf597
description: If your business requires you to request an approval for a discount, you can do so by using the Discount Approval button in the Industries CPQ Cart. By default, discounts are set to be auto-approved.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Approve Discounts in Industries CPQ

If your business requires you to request an approval for a discount, you can do so by using the **Discount Approval** button in the Industries CPQ Cart. By default, discounts are set to be auto-approved.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

The **Discount Approval** button invokes an OmniScript which calls the Integration Procedure (IP), CPQ/Submit Discounts for Approval. The IP invokes a remote action which submits all discounts for approval that have a status of Not Submitted. You can enable the discount status to require approvals or set it to be approved automatically using the CMT Administration Console.

For approval status implementation, see [ApprovalStatusInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalprocessinterface_652440.htm&type=5&language=en_US) and [DefaultApprovalStatusImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalprocessinterface_652440.htm&type=5&language=en_US).

1. [Know Your Approver](https://help.salesforce.com/s/articleView?id=ind.comms_know_your_approver.htm&release=264.0.0&type=5 "In Industries CPQ (Configure, Price, Quote), the person who approves discount submissions depends on the approval process setup in your organization. Different criteria, like discount percentage, product type, or deal size, can affect who the approver is.").
2. [Enable Discount Approvals in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_discount_approvals_in_industries_cpq.htm&release=264.0.0&type=5 "Before you can use the discount approval process, you must enable the feature in CME Adminstration.").
3. [Submit Discounts for Approval in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_submit_discounts_for_approval_in_industries_cpq.htm&release=264.0.0&type=5 "To manage discounts for quotes and orders in the Industries CPQ Cart, discounts have four states. You can approve discounts from the cart.").

- **[Know Your Approver](https://help.salesforce.com/s/articleView?id=ind.comms_know_your_approver.htm&release=264.0.0&type=5)**  
    In Industries CPQ (Configure, Price, Quote), the person who approves discount submissions depends on the approval process setup in your organization. Different criteria, like discount percentage, product type, or deal size, can affect who the approver is.
- **[Enable Discount Approvals in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_discount_approvals_in_industries_cpq.htm&release=264.0.0&type=5)**  
    Before you can use the discount approval process, you must enable the feature in CME Adminstration.
- **[Submit Discounts for Approval in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_submit_discounts_for_approval_in_industries_cpq.htm&release=264.0.0&type=5)**  
    To manage discounts for quotes and orders in the Industries CPQ Cart, discounts have four states. You can approve discounts from the cart.