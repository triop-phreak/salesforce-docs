---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d38dce70bcf27067ddc00ba5de54acf0f17dee159e66342b02cf2ad5be124d6
title: Advanced Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_troubleshoot_advanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_troubleshoot_advanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6823e017cd90b7abeb39922131b3b852b2fe609bc13e1ac9698cfc5cf1ad915b
description: Tips for advanced troubleshooting with Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Advanced Troubleshooting

Tips for advanced troubleshooting with Marketing Cloud Connect for Marketing Cloud Engagement.

## Marketing Cloud Connect Doesn’t Work After September 2016 Release

As of the September 2016 Marketing Cloud release, configure Connected App Authentication to ensure that Connect continues working in your account. If your Connected App OAuth Policies aren’t correctly configured, authentication from Engagement into Salesforce CRM is broken. Core Engagement functionality including triggered sends, automations, and Journey Builder sends are offline until OAuth Policies are configured correctly.

- How do I complete the Connected App Authentication?
    
    Don’t disconnect and reconnect your account. Have your Salesforce CRM Admin complete all steps for setting up Connected App Authentication. When completed, Marketing Cloud Connect resumes full functionality.
- Is there a specific error in Sales or Service Cloud?
    
    No. However, all Marketing Cloud Connect functionality that requires authentication from Engagement into Sales or Service Cloud fails.
- Is there a specific error in Engagement?
    
    No, but you can perform a quick account verification test by performing a guided send to a Salesforce Report. If the account is configured correctly, the send completes. If configuration isn’t complete, you receive this error: An embedded page at members.exacttarget.com says: An exception occurred while retrieving Salesforce credentials or attempting to log in to Salesforce. Confirm your Salesforce credentials and if the problem persists, contact your System administrator.

## Do Deep Links Work with Enterprise 2.0 Multi-Org Accounts?

Yes, but consider the following.

- When using deep links with Enterprise 2.0 multi-org accounts, you’re logged in to your default Engagement business unit. This login happens, regardless of whether that business unit has been configured for use with the Sales or Service Cloud by Marketing Cloud Connect.
- To access a business unit other than your default, log directly in to the desired Engagement business unit instead of using deep links to avoid changing the incorrect business unit.