---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d5be0bfc8c41608b1edbee7fc113859e434462210c53e6785f017448df67911
title: Auto Claims Initiate Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_initiate_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_initiate_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cfc3f8df37b3522765fe2ab90d5b3a789a6db72b00c16e6ea13d8ac63f2ea63
description: Claims adjusters have the responsibility of deciding how much money can be given for each claim. With the Claim Adjuster App, users can now quickly create a recovery record from the claim record.
products:
  - Insurance
release: "264"
---
# Auto Claims Initiate Recovery

Claims adjusters have the responsibility of deciding how much money can be given for each claim. With the Claim Adjuster App, users can now quickly create a recovery record from the claim record.

1. Navigate to the **Financials** tab of the claim record.
2. Click **Initiate Recovery**.
3. Select the coverages to initiate recovery and click **Next**.
4. Select the coverage to add recovery details, and click **Save**. When you're done, click **Next**.
    
    That's it! The recovery is initiated and you see a confirmation.
5. Now navigate to the **Related** on the claim record and scroll down to **Claim Recoveries**.
6. Select the claim recovery record you just created and click the pencil icon in the **Recovered Amount** field.
7. Enter the recovered amount and click **Save**.
8. If the recovered amount is equal to the estimated amount, the Status changes to **Accepted Recovery**.

- **[How Does Auto Claims Initiate Recovery Work](https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_auto_claims_initiate_recovery_work.htm&release=264.0.0&type=5)**  
    The claim recovery workflow is built using the ClaimRecovery OmniScript. You can find this OmniScript in OmniStudio OmniScripts under: