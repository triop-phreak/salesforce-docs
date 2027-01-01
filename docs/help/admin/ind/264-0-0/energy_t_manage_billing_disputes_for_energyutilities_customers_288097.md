---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f37fb6385e2ac69afec435b9e95b16e298b86a07fbf5ba0f8af4f2c19dca6e8e
title: Manage Billing Disputes for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_manage_billing_disputes_for_energyutilities_customers_288097.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_manage_billing_disputes_for_energyutilities_customers_288097.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfc62c4d75b7219331a1d2e886aa648acd15ee107c3dec081863ea7b2b37739b
description: In the Contact Center Console, support agents can investigate, manage, and resolve billing disputes raised by customers. Agents start by logging a case for the verified customer account. The case includes information about the bill under dispute, the billing statement, and the corresponding statement line item.
products:
  - Energy and Utilities
release: "264"
---
# Manage Billing Disputes for Energy & Utilities Customers

In the Contact Center Console, support agents can investigate, manage, and resolve billing disputes raised by customers. Agents start by logging a case for the verified customer account. The case includes information about the bill under dispute, the billing statement, and the corresponding statement line item.

The lifecycle of the billing dispute goes through the following stages:

- **Initiated**: The billing dispute case is open.
- **Under investigation**: The dispute case is being analyzed.
- **Response proposed**: A response has been sent to the customer.
- **Resolved - No Action**: The dispute is resolved with no further action. From this status, the case is automatically moved to **Closed**.
- **Resolved - Meter Read / Rebill**: A revised meter reading is captured and a request for a cancellation or rebill is issued to the backend billing system. After the billing system sends the confirmation, you can manually change the status to **Closed**.
- **Resolved - Adjustment Requested**: A financial adjustment to the customer’s account balance is required. You can send a request to the backend billing system for a balance adjustment. After you receive the updated account balance and a confirmation that the adjustment has been processed, manually close the ticket.
- **Closed**: The case is closed.

You can also put the billing account of the customer on Billing Hold until the dispute is resolved. As soon as the billing dispute case is created, the billing statement’s status field is set to Billing Dispute. After the case is closed, as part of the final state, the statement status is reverted back to Approved. The billing account status is set back to Active only if there are no more open billing dispute cases.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Billing** tab and click **Manage Billing Dispute**.
3. On the Create Case page, notice that the customer **Account Name** and **Account Number** are pre-populated.
4. Specify the **Priority** of the billing dispute complaint.
5. Enter a relevant **Subject** and provide a detailed **Description** of the billing dispute complaint.
6. Optionally, you can select a **Premises**, a billing **Statement**, and a **Statement Line item** associated with the complaint.
7. Click **Submit**.
8. Click **Finish**.