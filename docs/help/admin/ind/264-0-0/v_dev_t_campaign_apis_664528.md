---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5667b5f9b2525d1f8f4147bdd2a2500def79a58b8ad1f701de205951fa3b44
title: Campaign APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_campaign_apis_664528.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_campaign_apis_664528.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4fa5d2104791aca42310f3a76816fbe49053f871c03cad6cb15d43136b34246
description: Vlocity Relationship Manager enables sales advisors to create a call list campaign from customer contacts that Vlocity IQ has identified as potentially interested in a [document]. The Campaign APIs enable you to create and interact with these campaigns. POSTing to the /campaign resource streamlines creating the call list campaigns, with interested contacts and relevant documents attached in one API call. PUT updates the campaign status and members. GET accesses one or more campaigns that the current user has created from a given document.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Campaign APIs

Vlocity Relationship Manager enables sales advisors to create a call list campaign from customer contacts that Vlocity IQ has identified as potentially interested in a `[document]`. The Campaign APIs enable you to create and interact with these campaigns. POSTing to the `/campaign` resource streamlines creating the call list campaigns, with interested contacts and relevant documents attached in one API call. PUT updates the campaign status and members. GET accesses one or more campaigns that the current user has created from a given document.

Campaign APIs include the following:

- **[Create Campaign](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_campaign_664534.htm&release=264.0.0&type=5)**  
    Create a campaign. Create a custom campaign member status. Return campaign members with default status and a campaign content document, if provided. The primary content document is also stamped at the campaign level.
- **[Get Campaign](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_664573.htm&release=264.0.0&type=5)**  
    Given the content document and the owner, return a list of campaign IDs and campaign names that already have content documents attached.
- **[Update Campaign](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_664645.htm&release=264.0.0&type=5)**  
    Given a campaign, a user can update member status, contacts, and content documents associated with the campaign.
- **[Create Campaign Email Message](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_campaign_email_message_664706.htm&release=264.0.0&type=5)**  
    Send an email message associated with a campaign.
- **[Delete Campaign Member](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_delete_campaign_member_664774.htm&release=264.0.0&type=5)**  
    Remove the member specified by the member ID from the campaign.
- **[Get Campaign Attachments](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_attachments_664848.htm&release=264.0.0&type=5)**  
    Get the attachments on the campaign.
- **[Get Campaign Email Templates](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_email_templates_664911.htm&release=264.0.0&type=5)**  
    Get all of the predefined email templates in the org.
- **[Get Campaign Member List](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_list_664948.htm&release=264.0.0&type=5)**  
    Get all of the predefined email templates in the org.
- **[Get Campaign Member Stats](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_stats_665054.htm&release=264.0.0&type=5)**  
    Get campaign detail information and optional member statistics, such as member counts distribution by member status.
- **[Get Campaign Member Status](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_status_665126.htm&release=264.0.0&type=5)**  
    Get the list of campaign member status values.
- **[Update Campaign Field](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_field_665189.htm&release=264.0.0&type=5)**  
    Update campaign detail fields.
- **[Update Campaign Member](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_member_665252.htm&release=264.0.0&type=5)**  
    Update the campaign member status or targetCallDate.
- **[Update Campaign Member Status](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_member_status_665327.htm&release=264.0.0&type=5)**  
    Add or modify a list of campaign member status values.