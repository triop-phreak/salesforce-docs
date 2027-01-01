---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5911b927a1581fe0c8de6d6486e150edb906ef853b890c56772895d54c19c655
title: Auto Claims Initiate Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_initiate_recovery_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_initiate_recovery_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ff7c289045e23d8eca48c982131113d47fe008e232be8fe573b1c2afe5ebaa
description: Claims adjusters have the responsibility of deciding how much money can be given for each claim. With the Claim Adjuster App, users can now quickly create a recovery record from the claim record.
products:
  - Insurance
release: "264"
---
# Auto Claims Initiate Recovery

Claims adjusters have the responsibility of deciding how much money can be given for each claim. With the Claim Adjuster App, users can now quickly create a recovery record from the claim record.

1. Navigate to the **Financials** tab of the claim record.
2. Click **Initiate Recovery**.
    
    ![The Initiate Recovery button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-21381128-3b74-0a33-d8fe-70ea325239ce-en.png)
3. Select the coverages to initiate recovery and click **Next**.
    
    ![The Initiate Recovery screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-13d042a0-a672-aefc-4589-b47312bc3023-en.png)
4. Select the coverage to add recovery details, and click **Save**. When you're done, click **Next**.
    
    ![The Recovery Details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ff3796d8-6361-0c14-98dd-9a9501a3a391-en.png)
5. That's it! The recovery is initiated and you see a confirmation.
6. Now navigate to the **Related** on the claim record and scroll down to **Claim Recoveries**.
7. Select the claim recovery record you just created and click the pencil icon in the **Recovered Amount** field.
    
    ![The Claim Recovery record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-853f44ff-063e-6d89-07f1-80ea7d92da8a-en.png)
8. Enter the recovered amount and click **Save**.
9. If the recovered amount is equal to the estimated amount, the Status changes to **Accepted Recovery**.
    
    ![The Claim Recovery status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-78bc035d-be53-e707-be02-29621d352a20-en.png)
    
    If the recovered amount is less than the estimated amount, the Status changes to **Accepted with Additional Pursuit**.
    
    ![The Accepted with Additional Pursuit status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-0b427a30-3c96-1e11-caee-883d3eb9f158-en.png)
    
    The system automatically creates a new record for the amount that still needs to be recovered. You can edit this record again to enter the recovered amount and update the status.
    
    ![The Claim Recoveries record list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b3e00bf2-71c6-42cb-57ff-a67e24ba3c5d-en.png)

- **[How Auto Claims Initiate Recovery Works](https://help.salesforce.com/s/articleView?id=ind.insurance_how_auto_claims_initiate_recovery_works_omnistudio.htm&release=264.0.0&type=5)**  
    The claim recovery workflow is built using the ClaimRecovery OmniScript. You can find this OmniScript in OmniStudio OmniScripts under Type/Subtype: ins/ClaimRecovery and OmniScript Name: ClaimRecovery.