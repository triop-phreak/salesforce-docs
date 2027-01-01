---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42988a400962591fd35e79e8008cf2d47ed8ac898e8e5cc4104c01298d9c3609
title: Authorize Payment for Auto Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_authorize_payment_for_auto_claims_513341.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_authorize_payment_for_auto_claims_513341.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a485ceda2d67fd5ea6d995f3a8b23517923452c6564550781f5187afc9c8031
description: Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid. A guided OmniScript flow simplifies this approval process.
products:
  - Insurance
release: "264"
---
# Authorize Payment for Auto Claims

Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid. A guided OmniScript flow simplifies this approval process.

1. Navigate to the **Financials** tab of the claim record.
2. You can now create either a new loss item or a new expense item. For this example, we're creating a new loss item. Click **New Loss Item**.
3. Select the coverages for the item.
4. Enter details for the coverage and click **Add**.
    
    The Adjusted Amount here is automatically calculated by the workflow.
5. To individually pay an item, click **Pay** on the loss item.
6. To pay multiple items at once, select them and choose Pay from the drop-down.
    
    Any amount that exceeds the user's authority is sent for approval and the status is changed to Pending Authority. The approver receives an email with a link to approve this claim item. They are navigated to a page that lets them approve, deny, or reassign the request.
7. After approval, the status changes to Authority Approved. Now click **Pay**.
    
    The status changes to paid.

- **[How Does Authorize Payment for Auto Claims Work](https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_authorize_payment_for_auto_claims_work.htm&release=264.0.0&type=5)**  
    The claim recovery workflow runs using the claim covergae Integration Procedure. You can find this Integration Procedure in OmniStudio Integration Procedure under: