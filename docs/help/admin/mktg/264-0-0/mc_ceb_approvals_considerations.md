---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38aa8e4f261e94fb6d427e1130621f833d4c25cfdc18630ee8abf5b81be7350e
title: Content Builder Approvals Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_approvals_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_approvals_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1619a66a10576f876cd51a8742287d002bc8d1a9a20b1073f082cbd8d25d6546
description: Before you use Approvals with Content Builder in Marketing Cloud Engagement, review these considerations.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Content Builder Approvals Considerations

Before you use Approvals with Content Builder in Marketing Cloud Engagement, review these considerations.

- Before you enable Approvals for a business unit, create at least one team.
- When you turn on Approvals, current Email Studio or Content Builder emails are approved.
- To edit an approved email, withdraw the email from Approvals. If you withdraw an approved email with pending or scheduled jobs, the email is still used in its originally approved version, even if you edit it.
- To withdraw a shared email, unshare the email first, and then withdraw it from Approvals. Unsharing the email deletes all copies from other business units.
- To make sure that an active journey picks up changes to an approved edited email, start editing the email from Journey Builder. If you edit the email outside of the journey activity, refresh the activity to verify whether the journey includes the edits.