---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66829981216ab25c427445841b2fb5e5482b04813a0155174ff1958a6717eae8
title: Allow Content Previews in Link Posts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_rich_previews.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_rich_previews.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91b5484d759d87137db5ed2ce3a786b17898f9a35673db0e934c7d36f7b894bb
description: Salesforce provides rich media support for over 400 URL domains. When you share a supported link in a post, it’s converted into embedded videos, images, and other types of previews.
products:
  - Experiences
release: "264"
---
# Allow Content Previews in Link Posts

Salesforce provides rich media support for over 400 URL domains. When you share a supported link in a post, it’s converted into embedded videos, images, and other types of previews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce
              Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                <strong>Contact Manager</strong>, <strong>Developer</strong>, and
                <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Salesforce CRM, Approvals,
                Chatter email notifications, Chatter Invitations, and customer
                invitations aren’t available in <strong>Database.com</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38881e88">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38881e88 ">To enable Chatter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38881e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Enable Chatter before you enable link previews.

1. From Setup, enter Chatter Settings in the Quick Find box, and select **Chatter Settings**.
2. Click **Edit**, select **Allow Rich Link Previews**, and click **Save**.

Posts that have links to rich media content render those links as previews, like thumbnails, descriptions, and video players. Sometimes a post doesn’t render a link as a rich preview in the feed. An unrendered link means the URL domain for that link isn’t supported or we weren’t able to return the preview for the URL. To generate video previews, your URL must refer to a page that includes metadata for your video in either OpenGraph or oEmbed tags.

Rich media previews are enabled by default. If you disable rich media previews, users can preview only videos from YouTube.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note For a look-up list of supported URL domains, see [“URL Domains for Rich Link Previews in Feeds.”](https://help.salesforce.com/servlet/servlet.FileDownload?file=0150M000003xaB8QAI)

#### See Also

- [Customize Content Settings](https://help.salesforce.com/s/articleView?id=experience.content_settings.htm&release=264.0.0&type=5 "Modify the defaults for your Salesforce CRM Content organization and control settings like feature licenses, multilanguage search, and enhanced document viewer.")