---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7ab3f0f7cb818b4b5c0757e482ff4c77a2dc55ca9c14deff3170527e2c56fa
title: Track Link Engagement with UTM and Custom Link Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_manage_link_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_manage_link_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49553ab828946347d6f8ab8f7433f6d6dd3070551838bce0eaa945f4b878fd44
description: To measure how audiences engage across messaging channels, automate your link tagging, eliminating the need to add and maintain link parameters manually for every link. Apply standard UTM (Urchin Tracking Module) parameters for all links used in a business unit, content record, or individual link. Add a fallback value to each parameter so links stay tagged even when an editor doesn't add specific parameters.
products:
  - Cross Cloud
release: "264"
---
# Track Link Engagement with UTM and Custom Link Parameters

To measure how audiences engage across messaging channels, automate your link tagging, eliminating the need to add and maintain link parameters manually for every link. Apply standard UTM (Urchin Tracking Module) parameters for all links used in a business unit, content record, or individual link. Add a fallback value to each parameter so links stay tagged even when an editor doesn't add specific parameters.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**How:**

Configure parameters in the Web Tracking section of Marketing Setup. Enter values for standard UTM parameters or create custom parameters. To set parameters for a specific business unit, use the Manage Link Parameters section on the business unit record page.

Even if you do not plan to setup business units, enabling business units is a necessary prerequisite for this feature. To enable a business unit, go to Business Units under marketing setup and choose Enable Business Units.