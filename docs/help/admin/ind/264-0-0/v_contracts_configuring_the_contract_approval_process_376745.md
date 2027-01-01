---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf8ea469801a11306eb4857e87297f9943100e14c12f6369e15bb4eeae994fa
title: Configure the Contract Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_the_contract_approval_process_376745.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_contract_approval_process_376745.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52a93f28f7061a46bc67b1b2793fa73ecdda7541cc463a8d0bf6967657e4690
description: When configuring the Vlocity Contract State Model, you must configure the Field Update Action in both the Final Approval Actions and the Final Rejection Actions. Then, the contract status will reflect the settings when the contract is approved or rejected.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure the Contract Approval Process

When configuring the Vlocity Contract State Model, you must configure the Field Update Action in both the Final Approval Actions and the Final Rejection Actions. Then, the contract status will reflect the settings when the contract is approved or rejected.

1. From Setup, in the **Quick Find** box, enter Approval Processes.
2. Click **Approval Processes**.
3. From the **Manage Approval Processes For** list, select **Contract**.
4. In the **Active Approval Processes** related list, click **ContractApproval**.
5. In the **Final Approval Actions** related list, next to the Field Update action, click **Edit**.
6. In the **Picklist Options** area, select **A specific value Negotiating**.
    
    ![Update Approve Status screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_the_contract_state_5.jpg)
7. Click **Save**.
8. In the **Final Rejection Actions** list, next to the Field Update action, click **Edit**.
9. In the **Picklist Options** area, select **A specific value Negotiating**.
10. Click **Save**.