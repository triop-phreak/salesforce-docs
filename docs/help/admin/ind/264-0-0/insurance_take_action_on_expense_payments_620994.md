---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b148495c8e0a4b719b3e191345021c22d13b501667d4866fdbf667560c9d9a
title: Take Action on Expense Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_take_action_on_expense_payments_620994.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_take_action_on_expense_payments_620994.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9000d267bee8d3392b33b9ddb06a21409f95f2ba27ebf652c5c73dd0277517d5
description: A claims adjuster can pay, edit, or delete expense payment details for a coverage.
products:
  - Insurance
release: "264"
---
# Take Action on Expense Payments

A claims adjuster can pay, edit, or delete expense payment details for a coverage.

1. On a claim, click the **Financials** tab, and then expand the coverage with the expense item to edit.
2. Take action on one or more expenses.
    
    For a single item, click **Pay** to pay the expense.
    
    Or click the action dropdown and:
    
    - Select **Edit** to change expense details.
    - Select **Cancel** to cancel the payment. After you cancel a payment, the only available action is **Delete**.
    - Select **Delete** to remove the expense from your org.
    
    ![Expense item with the action dropdown menu next to the Pay button expanded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_expense_edit_800.png)
    
    To pay many expenses at once, select them manually or click **Select All Payable Items** in the dropdown menu at the top of the tab. Make sure only expenses are selected, then click **Pay** from the same dropdown menu to pay them. Other actions available in the top dropdown menu are those that apply to all selected payment details based on status.
    
    After you take action, the expense item status changes to reflect the next step in the financial workflow. For example, status can change from **New** to **Pending Authority**, or from **Authority Approved** to **Paid**.