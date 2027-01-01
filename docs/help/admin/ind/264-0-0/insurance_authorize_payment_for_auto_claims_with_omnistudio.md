---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53748f735eb30c5e7429424e90f11b69fedeca9f5248051bf5861bca8f2ece36
title: Authorize Payment for Auto Claims with OS License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_authorize_payment_for_auto_claims_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_authorize_payment_for_auto_claims_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9047d43b23d107967eaf1638339b7cd289ea6967e591883fa20b2d394185c205
description: Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid. A guided OmniScript flow simplifies this approval process.
products:
  - Insurance
release: "264"
---
# Authorize Payment for Auto Claims with OS License

Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid. A guided OmniScript flow simplifies this approval process.

1. Navigate to the **Financials** tab of the claim record.
2. You can now create either a new loss item or a new expense item.
    
    For this example, we're creating a new loss item. Click **New Loss Item**.
    
    ![The New Loss Item button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-d91345b4-9448-e765-4833-fede9a00e56c-en.png)
3. Select the coverages for the item.
    
    ![The Coverage field on the Financials tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-7d8577d1-1a10-72a4-c1dd-20837ca2757f-en.png)
4. Enter details for the coverage and click **Add**.
    
    The Adjusted Amount here is automatically calculated by the workflow.
    
    ![The Financials tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5754917d-63e1-d1c3-296b-83f8f9587717-en.png)
5. To individually pay an item, click **Pay** on the loss item.
    
    ![The Pay button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-7bd419ab-3531-7ba0-b7b9-98a0bbae593d-en.png)
6. To pay multiple items at once, select them and choose Pay from the drop-down.
    
    ![The options to pay multiple items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-eb8b4241-7232-a231-45cf-8dc8d190c88b-en.png)
7. Any amount that exceeds the user's authority is sent for approval and the status is changed to Pending Authority.
    
    ![The Pending Authority status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-200667b4-9770-4c47-edb6-d4905f935c7c-en.png)
8. The approver receives an email with a link to approve this claim item. They are navigated to a page that lets them approve, deny, or reassign the request.
    
    ![The approver options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ebbf1bc4-f2f0-10d3-5564-766e192d320c-en.png)
9. After approval, the status changes to Authority Approved. Now click **Pay**.
    
    ![The Authority Approved status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5f0d88d4-7099-ee17-15fd-e359a33c7da4-en.png)
10. The status changes to paid.
    
    ![The Paid status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-37480fc1-ba35-b73e-c126-cbba579928f8-en.png)

- **[How Authorize Payment for Auto Claims Works](https://help.salesforce.com/s/articleView?id=ind.insurance_how_authorize_payment_for_auto_claims_works_omnistudio.htm&release=264.0.0&type=5)**  
    Understand the workflow for payment authorization, and the levels of claim users and their authorities.