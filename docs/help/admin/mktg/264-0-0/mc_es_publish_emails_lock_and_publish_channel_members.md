---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 653764de71fa8f74ab8f1606c9edfd90d5db6aad163d8b6ec24ea41b1c31f6e6
title: Publish Emails to Lock and Publish Channel Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_publish_emails_lock_and_publish_channel_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_publish_emails_lock_and_publish_channel_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89922a5b10b56d9fcb609b3cb379a367d7eaa606c7e54abc82c73b52a82e52fe
description: You can publish emails for use by lock and publish accounts in an Email Studio Enterprise account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Publish Emails to Lock and Publish Channel Members

You can publish emails for use by lock and publish accounts in an Email Studio Enterprise account.

You need an enterprise account with lock and publish enabled. Contact your account representative.

As an administrator, use Enterprise to create emails for use by Enterprise lock and publish accounts. You can publish that email to a global folder for use by all lock and publish accounts, or you can create subfolders under that folder and publish the emails to those locations. When you create emails in Enterprise, the administrator controls what content to include in the email. The lock and publish accounts can choose when to send the emails and to which subscribers, but the overall content of the email remains constant. This feature helps to maintain a consistent look and branding across an organization.

To let your lock and publish channel members send an email you've created, publish the email to the channel members from the email workspace.

1. Navigate to Content and choose the location of your email.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note To publish in a subfolder of the My Emails folder, right-click the My Emails folder.
2. Create the email.
3. In the folder that contains the email, select the checkbox next to the email.
4. Click ![Enterprise Publish Email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/enterprise-publish-emails-icon.png) next to the email.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note You can’t publish emails that contain dynamic content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If your account uses the multi-publish and unpublish feature, a checkmark in the Published column indicates which emails are published to your channel members. To publish an email, select it and click ![Enterprise Publish Email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/enterprise-publish-emails-icon.png) in the taskbar.
5. Complete the Publish Emails modal.
    1. Edit the field email name.
    2. Lock and publish channel members see this email name in their Global Emails folder, but they can’t change the name. Edit the email subject. You can’t use dynamic content. Lock and publish channel members see the subject, but they can’t change it.
    3. Select the availability.
    4. Select a lock and publish option. To select channel members individually, select the node in the Channel box and select the members from the Members box.
6. Click **Publish**.

The email appears in each selected channel member's Global Emails folder at the specified start time. If you selected always available, it appears immediately.