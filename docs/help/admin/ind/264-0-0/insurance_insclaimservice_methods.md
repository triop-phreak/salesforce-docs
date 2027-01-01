---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec655db28cba02d0085253a52a10d800c497238289fae7e040ef5332011bc994
title: InsClaimService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a04b883504566480c7205059411c8111122f50aa18b5746249f4f0abaf198d1
description: Create and update claims, verify coverages, recover funds on claims, and run underwriting and state transition rules with the help of the claim service methods.
products:
  - Insurance
release: "264"
---
# InsClaimService Methods

Create and update claims, verify coverages, recover funds on claims, and run underwriting and state transition rules with the help of the claim service methods.

- **[InsClaimService:createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5)**  
    Use this service to create or update a claim.
- **[InsClaimService:createUpdateClaimRecoveries](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__createupdateclaimrecoveries.htm&release=264.0.0&type=5)**  
    Use this service to create or update records that represent a recovery of funds on an insurance claim.
- **[InsClaimService:getClaimRecoveries](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getclaimrecoveries.htm&release=264.0.0&type=5)**  
    Use this service to get a list of claim recoveries for a claim.
- **[InsClaimService:getRuleLogs](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__getrulelogs.htm&release=264.0.0&type=5)**  
    Use this service to retrieve rule logs for a claim, sorted by execution date in ascending order.
- **[InsClaimService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&release=264.0.0&type=5)**  
    Use this service in claim flows to invoke underwriting rules you've added to a product.
- **[InsClaimService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokerules.htm&release=264.0.0&type=5)**  
    Use this service to invoke state transition rules associated with a target state transition on a target claim. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target claim to the new state.
- **[InsClaimService:verifyCoverage](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__verifycoverage.htm&release=264.0.0&type=5)**  
    Use this service to verify valid insurance coverage for a policyholder who is filing a claim.