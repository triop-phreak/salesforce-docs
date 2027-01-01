---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43817f6b889265c228807f36247acec568aceb3b27bd76f5406ac90e50fa0388
title: Use Email to Post to Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_email_to_post.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_email_to_post.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 453a36947f5ded01285bf74bdc73fea982f9a01023d145db6311ba4c001cacc6
description: In Salesforce Classic, email posts to the Chatter groups that you have access to.
products:
  - Experiences
release: "264"
---
# Use Email to Post to Chatter Groups

In Salesforce Classic, email posts to the Chatter groups that you have access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

If your admin has enabled this feature, you can email your posts to any public group. Your admin can also let you include attachments. You can email posts to a private or unlisted group only if you’re a member. Use the email address associated with your Salesforce user account.

1. To launch a blank email to the group using your local email client, go to the group detail page, and click **Post by email** below the group description.
2. Enter your message in the email body, including attachments if needed, and send the email.
    
    Attachments to the email are added as files in Chatter and shared with the group.

The email content displays as a post on the group detail page. Any hashtags that you include in the email body (for example, #TeamExcellence) are converted to topics on the post. If you include more than one attachment , the first attachment is added as part of the post and other attachments are added in comments.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_tip.png)

Tip Save the group’s email address as a contact in your mail client or mobile device for easy access in the future. If you copy and paste the mailto: link directly into the contact’s email field, some mail clients can consider the link invalid and prevent you from sending email to the contact. Try removing the parenthetical group name from the first part of the email address. For example, remove (My Group) from (My Group)0f9b000000004cmkaq@post.k-pxyvmac.kp0.chatter.salesforce.com.

The following limitations apply to posting to a group using email:

- The 10,000 character limit for Chatter posts also applies to posts created through email. Any text in your email beyond this limit is not included in the post.
- The maximum message size is 25 MB, including text and attachments.
- The email subject is not included in the post.
- You can create text posts using email and include links in the text. You can also include up to 25 attachments. You can’t mention people, create polls, or give titles to links when posting to the group by email.
- Character-level formatting, such as the use of bold or different type sizes, is not supported.
- Email addresses must be unique at the group level. Imagine that multiple user profiles in your organization use the same email address. If that address is used to post to a group, then the user profile associated with the group is used on the post. If the email address is shared between multiple user profiles in the same group, the email is blocked.
- Signature text is treated as part of your post. Default signatures inserted by mobile devices, such as Sent from my iPhone, are automatically removed. Before sending your email, delete custom signatures and any extra text that you don't want posted to Chatter. Or, add a separator line to the top of your signature to have it automatically removed. The separator line must have a minimum of one of the following characters:
    
    - Dash (\-)
    - Equal sign (\=)
    - Underscore (\_)
    
    You can also use any combination of these characters or double-dash space (\-- ), which respects [RFC 3676 4.3](http://tools.ietf.org/html/rfc3676#section-4.3).