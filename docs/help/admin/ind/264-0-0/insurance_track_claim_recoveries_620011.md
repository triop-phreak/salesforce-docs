---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0a29a687a46df045215fd31b68d6b0cb6340b0c2b35926df51b5cc4ff480609
title: Track Claim Recoveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_track_claim_recoveries_620011.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_track_claim_recoveries_620011.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82da40c3a3c8f8be80cec33f5aee6b9aee5e614f2f954ba5a35c662c7d657bb9
description: Gain insight into claim recoveries and how pending and actual recoveries impact overall financial exposure. Maintain a complete history of each step of the recovery effort as team members pursue, accept, and seek additional recovery amounts.
products:
  - Insurance
release: "264"
---
# Track Claim Recoveries

Gain insight into claim recoveries and how pending and actual recoveries impact overall financial exposure. Maintain a complete history of each step of the recovery effort as team members pursue, accept, and seek additional recovery amounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Use the Salesforce FSC ClaimRecovery object to track claim recoveries, not the vlocity\_ClaimRecovery\_\_c object.

- **[Get to Know the Claim Recovery Workflow](https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_claim_recovery_workflow.htm&release=264.0.0&type=5)**  
    You can configure business processes to support several different recovery paths.
- **[Create Business Processes to Manage Claim Recovery](https://help.salesforce.com/s/articleView?id=ind.insurance_create_business_processes_to_manage_claim_recovery.htm&release=264.0.0&type=5)**  
    Use the Claim Recovery object in the Salesforce data model along with `InsClaimRecoveryService:getClaimRecoveries` and `InsClaimRecoveryService:createUpdateClaimRecoveries` services. An end-to-end process maintains a complete history of claim recovery efforts and shows how recoveries affect overall financial exposure over time.