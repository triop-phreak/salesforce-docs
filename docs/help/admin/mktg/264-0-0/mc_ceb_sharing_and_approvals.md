---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08bcd57530c2c285413c0f540fca5ad05f783d77320c592d89780fcc5ad1ea7
title: Sharing and Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_sharing_and_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_sharing_and_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd04fea810badce2c989aacd2c8200c4bd2042779198c1de315bf2f1a4c92b6
description: If you have Content Builder Approvals enabled, use these guidelines when sharing emails.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Sharing and Approvals

If you have Content Builder Approvals enabled, use these guidelines when sharing emails.

- If Approvals is enabled in your business unit, you cannot share an email to another business unit unless it is approved.
- You can only share approved emails from business units with Approvals enabled.
- To revoke the approval status of a shared email, first unshare the email from all business units. Once modified and re-approved, you can share it again.
- If your email was shared with Edit Locally permissions, any local edit created by a recipient business unit is deleted when the email is unshared.
- If Approvals is not enabled in the business unit sharing the email, but it is enabled in a recipient's business unit, the recipient cannot send the email, as they cannot create an approval workflow for an email owned by another business unit. Use one of these options:
    - Option 1: The recipient duplicates the shared email and creates an approval workflow for the new email.
    - Option 2: If the original email was shared with Edit Locally permissions, the recipient creates a local edit and saves it to a local folder. The recipient then creates a workflow associated to the local edit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Note In both options, the new email does not inherit content edits made to the original shared email.