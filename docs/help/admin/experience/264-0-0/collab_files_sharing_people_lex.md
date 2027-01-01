---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa479cd55b14f8de593de5904d00b07f9120630ce4d7320d4e52bd1379c50dfd
title: Share Files with People in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_sharing_people_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_people_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07ee22b7d23604a856d7aa6ae7edc9bc8fd01800b214006f4731202daf173cce
description: Share files with people privately and set Viewer or Collaborator access for each person who you share the file with.
products:
  - Experiences
release: "264"
---
# Share Files with People in Lightning Experience

Share files with people privately and set **Viewer** or **Collaborator** access for each person who you share the file with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

Share a file privately so that only specific people in your company can see it. By default, anyone who can see a file can share it.

To share a file with one or more users in your company:

1. Start by sharing the file from one of these locations:
    
    - Next to the file on Files home, click ![FileActionsArrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_actions_arrow.png)**Share**.
    - On the detail page of the file you want to share, click **Share**.
    - From the file preview player, click ![File share arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_share_lex.png)
2. Enter the name of the person who you want to share the file with, and select the name by clicking it. To share with more than one person, enter more names.
3. Choose the file permission you want your audience to have. By default, they have collaborator permission, which lets them view, download, share, change permission, edit the file, and upload new versions. To give your audience permission to view, download, and share files, select **Viewer**.
4. Optionally, add information to the message that recipients receive.
5. Click **Share** and **Close**. Recipients receive a link to the file and a message that you have shared a file with them. Lightning Experience users receive this message as an email notification. Salesforce Classic users get a private Chatter message on their My Messages page on the Chatter tab. If Classic users have email notifications for Chatter messages enabled, they also get an email notification.

If you want to stop sharing with a person or a group, in the Sharing Settings dialog box, click ![blue X button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/eop_following_on.png) next to the person or group's name.

To see everyone the file is shared with, from the Share File window, click **Who Can Access**. Update file permissions or stop sharing the file by clicking ![blue X button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/eop_following_on.png) next to the name of a person or group. To prevent others from changing who can access the file, select **Prevent others from sharing and unsharing**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- There is no share button or option on the file detail page on an Experience Cloud site or in an internal org, if the file originated from the site.
- Documents from the Documents tab and attachments from the Notes and Attachments related list aren't listed on Files home. They can't be shared as Salesforce Files.
- If content files are part of a content pack or delivery, they can be shared with more people than are shown in **Share with People**.
- A file can be shared a maximum of 2000 times. This count includes shares with records, people, and groups. If a file is approaching the maximum number of shares, consider creating a public link or making the file public by posting it to your feed.