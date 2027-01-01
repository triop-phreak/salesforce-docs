---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5c0720698362090aeeb4bd1193ffa6c5bf2f01efa93d9705532e818faec699
title: Create a Payment Authorization Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_create_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_create_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66717fa35ecd03f554b7ae3c35ecda98205f269a7cd2d716598d456fb00910b3
description: Configure the building blocks of your business process for financial transaction payment authorization.
products:
  - Insurance
release: "264"
---
# Create a Payment Authorization Workflow

Configure the building blocks of your business process for financial transaction payment authorization.

- **[Set Limits on Amounts Users Can Pay and Approve](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_limits_for_users.htm&release=264.0.0&type=5)**  
    Limit how much users can pay or approve for each type of financial activity by using User Financial Authority records.
- **[Create Approval Processes for Financial Authorization Workflows](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_approval_processes.htm&release=264.0.0&type=5)**  
    Create an approval process that routes payment authorization requests to the appropriate manager or supervisor.
- **[Create Flows for Financial Authorization Workflows](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_flows.htm&release=264.0.0&type=5)**  
    Create two clones of the **Update Records Based on Their Financial Authority Approval Status** flow. Configure them to take required actions when a user's financial authority is either approved or rejected.
- **[Check Financial Authority in Claim Payment Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_claiminitiatepaymentip.htm&release=264.0.0&type=5)**  
    As part of your financial authorization workflow, configure the Integration Procedure that's specified for the **ClaimInitiatePaymentIP** Insurance Configuration Setup custom setting. This is the same Integration Procedure that's kicked off by `InsClaimItemService: invokeInitiatePaymentIP`.
- **[Configure Claim Financial Settings](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_claim_financial_settings.htm&release=264.0.0&type=5)**  
    Services use Claim Financial Settings to identify which records require financial authorization. Configure them to use **Pending Authority**, **Authority Approved**, and **Authority Denied** status values.