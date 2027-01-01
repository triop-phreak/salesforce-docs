---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b17b04ec9c6ff67b9bc08a884c1167fc9888377e470cdc5215b96bb8d1f23635
title: Take Action on Loss Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_take_action_on_loss_payments_620890.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_take_action_on_loss_payments_620890.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 001447b259b05cf625918de5323579401d537a44091e6a14edaaffc46aac4f0a
description: A claims adjuster can choose from a full slate of financial actions, from initial payments, through approval processes and payment issuance, to payment cancellations.
products:
  - Insurance
release: "264"
---
# Take Action on Loss Payments

A claims adjuster can choose from a full slate of financial actions, from initial payments, through approval processes and payment issuance, to payment cancellations.

1. On a claim, click the **Financials** tab, and then expand the coverage with the loss item to process.
2. Take action on one or more losses.
    
    For a single item, click **Pay** or select a different action from the dropdown menu. You can choose from a list of payment actions tailored for each status. For payment cancellations, offsetting tracking entries effectively remove the payment from claim financials and policy term standings.
    
    ![An open payment detail with options to edit, delete, or request approval](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_800.png)
    
    Don't edit the Coverage field if adjustments have already been made and saved, because this can corrupt the policy term data. To associate the loss item with a new coverage, delete the existing Claim Coverage Payment Detail (CCPD) record and create one.
    
    To pay many losses at once, select them manually or click **Select All Payable Items** in the dropdown menu at the top of the tab. Make sure only losses are selected, then click **Pay** from the same dropdown menu to pay them. Other actions available in the top dropdown menu are those that apply to all selected payment details based on status.
    
    ![Multiple payment details selected with an option to pay them all](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_multiselect_selectallpayable.png)
    
    After you take action, the payment detail status changes to reflect the next step in the financial workflow. For example, status can change from **Open** to **Pending Authority**, or from **Authority Approved** to **Paid**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If any coverage limit is exceeded without ex gratia approval, the page shows an error and none of the selected items get paid. For details about ex gratia configuration, see [Configure the Request Ex Gratia Payment Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_request_ex_gratia_payment_action_619782.htm&release=264.0.0&type=5 "Configure a Request Ex Gratia payment action to streamline requests for ex gratia payments. When users click Request Ex Gratia, the action invokes an integration procedure that changes a payment detail status to Ex Gratia Requested. The action also invokes an approval process. For approved requests, a custom setting lets the limit class allow payments to post if they're over the limit.").