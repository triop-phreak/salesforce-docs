---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32463220c9dae5a71b82048f31f90bc9b5f8d07343f80a60e2e4acca1b988450
title: Enable Manual Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_approvals_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_approvals_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1968268088addfbc42cdfc0f077dec7c446ebd658061625a6333a91d134c17e4
description: Ensure that content sent through Distributed Marketing is compliant by routing sends through other Salesforce users for review. To enable manual approval, create an approvals process for Distributed Marketing content. Then enable manual approvals in the Distributed Marketing Administration app. Designated approvers review content before it's sent.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Manual Approval

Ensure that content sent through Distributed Marketing is compliant by routing sends through other Salesforce users for review. To enable manual approval, create an approvals process for Distributed Marketing content. Then enable manual approvals in the Distributed Marketing Administration app. Designated approvers review content before it's sent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Enabling the approval process affects the max number of individuals that can be sent to at once, during a Segmented Send.

Here are some considerations when enabling manual approval:

- Manual approval uses a Salesforce Approval Process. Take the [Flow Builder](https://trailhead.salesforce.com/en/content/learn/modules/business_process_automation) module in Trailhead.
- If you have the DM Approver permission set, you can see the preview on the approval record.
- Approval can be required all the time or only when certain conditions apply.
- If a send cap is defined, sends are consumed when the business user submits the send for approval, not when the send is approved or rejected. If a send is rejected, the send isn't credited back to the business user until the cap is reset.
- When a message is assigned to an approver, the approver can preview, approve, or reject the content. Approvers don't require access to the rest of Distributed Marketing.
- When a business user submits a single email for approval, such as when sending a message using Quick Send, the email is sent after the content is approved. If the email is rejected, the message isn't sent.
- When a business user submits multiple messages for approval using campaign sends, emails are sent after all emails on the journey are approved. If any of the emails are rejected, no messages are sent. The associated campaign members are available for resubmission on the Pending Submissions Page (formerly the Pending Approvals page).
- If a message is rejected, approvers can leave rejection reasons using the standard approval process comments feature. The submitter doesn't currently receive a notification.
- If there's an error sending a message, such as when a required field is missing, the submitter receives a notification to the email address listed on their user record.
- If the approval process is enabled, the maximum number of individuals that can be sent to at once in the campaign decreases. Consider lowering the cap or selecting fewer members for submission. Results can vary, but 200 is likely the max when approvals are on.

- **[Create an Approval Process for Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_simple_approval.htm&release=264.0.0&type=5)**  
    Define the Salesforce users who are responsible for approving Distributed Marketing content and the workflow they follow. You can create a simple approval process for Distributed Marketing, or a more complex approval process, to support your specific business needs by modifying approver and action selections.
- **[Enable Manual Approval for Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_manual_approval.htm&release=264.0.0&type=5)**  
    You can enable manual approval for Marketing Cloud Engagement Distributed Marketing. Bulk sends are also supported in manual approval.
- **[Create a Bulk Send Approval Process for Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_bulk_send_approval.htm&release=264.0.0&type=5)**  
    Specify the Salesforce users who are responsible for bulk approving Distributed Marketing content, and configure the workflow that they follow.