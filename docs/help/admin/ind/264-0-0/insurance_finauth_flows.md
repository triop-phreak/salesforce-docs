---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 004ac2a7c4adb30cb9979a0b01fccf03e4c7b79e78f2acecd7f7ea7e6656f747
title: Create Flows for Financial Authorization Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bc1d04953ee55e0bb06116847d5da336f5b91ea3e8ba43e73339e07f64574e7
description: Create two clones of the Update Records Based on Their Financial Authority Approval Status flow. Configure them to take required actions when a user's financial authority is either approved or rejected.
products:
  - Insurance
release: "264"
---
# Create Flows for Financial Authorization Workflows

Create two clones of the **Update Records Based on Their Financial Authority Approval Status** flow. Configure them to take required actions when a user's financial authority is either approved or rejected.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Update Records Based on Their Financial Authority Approval Status**.
3. Click **Save As**.
4. Enter a label and name, and then click **Save**.
5. In the Start element of one of the cloned flows, specify a set entry condition to launch the flow when a Claim object is updated with a FinancialAuthorityStatus value of Authority Approved.
    
    While you can configure a different value, the pre-configured tools included with Insurance are set up to use **Authority Approved**. It's easiest to use this default value.
    
    ![Start element configured to run when a financial authority request is approved](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/flow_uaf_configapprove.png)
6. In the other cloned flow, specify a set entry condition to launch the flow when the FinancialAuthorityStatus value is Authority Denied.
    
    ![Start element configured to run when a financial authority request is rejected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/flow_uaf_configreject.png)
7. After configuring the cloned flows, activate them.