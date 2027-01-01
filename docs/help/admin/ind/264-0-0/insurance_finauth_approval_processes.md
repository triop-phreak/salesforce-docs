---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e3f8eaafc4deab0f525aa370525ae918d8b32df84863500c07d4809b70b1cf
title: Create Approval Processes for Financial Authorization Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_approval_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_approval_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d65df13e35be834299ec809a626618cdc6db60cc8a35d23c3ea01616be27448e
description: Create an approval process that routes payment authorization requests to the appropriate manager or supervisor.
products:
  - Insurance
release: "264"
---
# Create Approval Processes for Financial Authorization Workflows

Create an approval process that routes payment authorization requests to the appropriate manager or supervisor.

To align your approval process with pre-configured tools for financial authorization workflows, have the Approval Action update the field to **Authority Approved**. Have the Rejection Action update the field to **Authority Denied**.

The approval process locks the Claim record until an approver approves or rejects the request. To lock other claim objects during the approval process, use locking statements in Apex.

After an approver acts on a request, claims have a financial authority status of either Authority Approved or Authority Denied only temporarily. These statuses immediately trigger either an Approved flow or a Rejected flow. The flows update claim coverage and claim coverage payment detail records to the correct status. In the approval process, we recommend you configure the Final Approval Action and Final Rejection Action to update the claim's financial authority status back to No Authority Pending. If another approval process kicks off, the claim switches from No Authority Pending back to Pending Authority again.

![Approval process for claims](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/approvalprocess_ufa.png)

## See Also

- [Approval Processes](https://help.salesforce.com/s/articleview?id=platform.what_are_approvals.htm&type=5)
- [_Developer Guide:_ Locking Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langcon_apex_locking_statements.htm)