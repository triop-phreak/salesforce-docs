---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4d8bf3dd0b2ac688990e7d984a495f4b5aed277fe1ebdec26a389fe74073496
title: Configure Digital Experiences for Enhanced Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_setup_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d014189147bfea070a4f84ae223e01c9119f8f34ada800dc15ae0c62eaaf341c
description: When you send enhanced email with Account Engagement, you can use the Digital Experiences app as a unified image repository. Digital Experiences offers a CMS workspace where you can save files and control user access and a CMS channel where those files can be published. When you use Digital Experiences with enhanced email, the images published to your channel become available while marketers are building emails.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure Digital Experiences for Enhanced Email

When you send enhanced email with Account Engagement, you can use the Digital Experiences app as a unified image repository. Digital Experiences offers a CMS workspace where you can save files and control user access and a CMS channel where those files can be published. When you use Digital Experiences with enhanced email, the images published to your channel become available while marketers are building emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80778e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80778e72 ">To configure Digital Experiences workspaces and channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80778e72 ">
              <p>Modify All Data </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Create CMS Workspaces and Channels</p>
            </td>

          </tr>
        </tbody>
      </table>

Digital Experiences contributors must have the Salesforce user license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Digital Experiences can be used with enhanced email and landing page experiences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Enhanced email and landing page experiences don't support Enhanced Channels. Instead, create a channel using the 'Use non-enhanced APIs' option.

1. Click the Digital Experiences Home action menu, select **CMS Channel**, choose a Public Channel, and then click **Create Channel**.
    
    Using a public channel ensures that you can delete the Pardot package in the future.
2. Name the channel something descriptive, such as Email Content or a business unit name, and then save it. You can edit the channel name at any time.
3. To configure a channel’s domain, edit the channel.
    1. From the channel list, click the action menu, and then select **Edit**.
    2. Select **Enable Domain**, choose the domain you configured from the dropdown, and then save.
4. Click the Digital Experiences Home action menu, select CMS Workspace, and then click **Add Workspace**.
5. To configure your workspace, follow the prompts.
    1. Name the workspace and select the channel you want to include.
    2. Select the Salesforce users that need access to the workspace, and then select a role for each.
        
        A content manager has full access to a workspace’s files. A content admin can also edit the workspace settings.
    3. Select the languages you want to support and include a default language.
    4. Review your settings, and then click **Done**.
6. From the Content Setup page, click **Select Channel**, choose the one you created from the dropdown, and save.

#### See Also

- [Work with Image Content in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_images_overview.htm&language=en_US)
- [Navigate the Digital Experiences Home Tab](https://help.salesforce.com/s/articleView?id=xcloud.cms_home.htm&language=en_US)
- [Work with Content in the Translation Lifecycle](https://help.salesforce.com/s/articleView?id=xcloud.cms_translation_content.htm&language=en_US)