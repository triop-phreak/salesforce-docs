---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73167d0680a0a1731eef69e0d8fd8e66cbdea8225b62ef7a15bc9efc82d617a3
title: Share Files with People in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_sharing_people.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_people.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 276c078dee85417123cc7e8e4f7a9ba404d47d2eaa8739253ccdab37035681c0
description: Share files with people privately and set Viewer or Collaborator access for each person that you share the file with.
products:
  - Experiences
release: "264"
---
# Share Files with People in Salesforce Classic

Share files with people privately and set **Viewer** or **Collaborator** access for each person that you share the file with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

Share a file privately so that only specific people in your company can see it. By default, anyone who can see a file can share it.

To share a file with one or more users in your company:

1. Start by sharing the file from one of these locations:
    
    - On the detail page of the file you want to share, click ![Share File](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_share.png) **File Sharing Settings** | **Share with people**. Or click **Sharing Settings**, and then click **People** in the Sharing Settings dialog box.
    - Next to the file in a feed, click **More Actions** | **File Sharing Settings**, and then click **People** in the Sharing Settings dialog box.
    - Next to the file on the Files home page, click ![FileActionsArrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_actions_arrow.png)**Share with people**.
    - On a file hover, click ![Share file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_share.png) **Share File** and then click **People** in the Sharing Settings dialog box.
2. Enter the name of the person who you want to share the file with, and then select a file by clicking its name.
3. Choose the file permission you want your audience to have. By default, they have collaborator permission, which lets them view, download, share, change permission, edit the file, and upload new versions. Give them permission to view, download, and share files by selecting **Viewer**.
4. To share the file with more people, enter more names.
5. Optionally, add information to the message that recipients receive.
6. Click **Share** and **Close**. Recipients receive a link to the file and a message that you have shared the file with them. Lightning Experience users receive this message as an email notification. Salesforce Classic users get a private Chatter message on their My Messages page on the Chatter tab. If Classic users have email notifications for Chatter messages enabled, they also get an email notification .

Unless the file’s already shared with your company, it's privately shared and displays the privately shared icon (![Privately Shared](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_privately_shared.png)). It's not posted anywhere, and only the people who you specifically shared it with can find and view it. If it’s already shared with your company, it retains the “your company” icon (![Company-wide](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_company_wide.png)) and anyone in your company can find and view it.

To stop sharing the file with a person or a group, in the Sharing Settings dialog box, click ![blue X button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/eop_following_on.png) next to the person or group's name. If you don’t want others to change who can access the file, select **Prevent others from sharing and unsharing**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- There is no share button or option on the file detail page on an Experience Cloud site or in an internal org, if the file originated from the site.
- Documents from the Documents tab and attachments from the Notes and Attachments related list aren't listed on Files home. And they can't be shared as Salesforce Files.
- If content files are part of a content pack or delivery, they can be shared with more people than shown in **Share with People**.
- A file can be shared a maximum of 2000 times. This count includes shares with records, people, and groups. If a file is approaching the maximum number of shares, consider creating a public link or making the file public by posting it to your feed.

#### See Also

- [View Where a File Is Shared](https://help.salesforce.com/s/articleView?id=experience.collab_files_shared_with.htm&release=264.0.0&type=5 "Find out who can see a file and their level of access. From the File Detail page, you can access a full list of every person or object the file is shared with.")