---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b62cf526d53c9b901960dbfc0f1af96045e89593f91784a87e569bcdc6b6ca38
title: Deploy a Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_distribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_distribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72018833502f0358a2c4b703ab848dd9bc78ab4920b4d10dc13ade271efd8220
description: After you’ve designed and tested your flow approval process, you’re ready to put it to work.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Deploy a Flow Approval Process

After you’ve designed and tested your flow approval process, you’re ready to put it to work.

- **[Set Up an Org-Wide Email Address for Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_org_wide_email_address.htm&release=264.0.0&type=5)**  
    To send emails from Flow Approval Processes, create an org-wide email address.
- **[Activate or Deactivate a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_distribute_activate.htm&release=264.0.0&type=5)**  
    You can have multiple versions of a flow approval process in Salesforce, but only one version of each flow approval process can be active at a time. You can activate or deactivate a flow approval process in Flow Builder or from the flow approval process’s detail page in Setup.
- **[Make Autolaunched Flow Approval Processes Available to Users](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5)**  
    Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.