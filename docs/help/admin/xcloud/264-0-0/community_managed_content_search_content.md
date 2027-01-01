---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c76f4d199c6bbd6e803d962a9a2921ec69c681a993a1db15814c6d9894c1705
title: Enable Search for Content in CMS Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/community_managed_content_search_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_search_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2de0cb491f3382f1a268adafeb92f1c4b83101cee5ce24b43c602dafe091cedf
description: Make finding CMS content easier for your users. Configure search within all your channels, including Experience Cloud sites, Commerce Cloud, Marketing Cloud Engagement, Heroku, LEX apps, and more.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Enable Search for Content in CMS Channels

Make finding CMS content easier for your users. Configure search within all your channels, including Experience Cloud sites, Commerce Cloud, Marketing Cloud Engagement, Heroku, LEX apps, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10481e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10481e69 ">To create a channel in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10481e69 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create CMS Workspaces and Channels</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10481e69 ">To manage channel settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10481e69 ">A CMS workspace contributor role of content admin </td>

          </tr>
        </tbody>
      </table>

Enable search for your Salesforce org’s channels in the CMS Channels tab and get your users to the CMS content they need.

1. From Setup, open the relevant user profile and click **Edit**. In the Tab Settings section, set CMS Channels to **Default On**.
    
    If the profile uses the [Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&type=5&language=en_US), open the user profile and click **Object Settings** | **Tab Settings**.
2. Save your changes, log out of your org, and then log back in to access your changes.
3. To enable search for your channels in your org, open the CMS Channels tab in Salesforce CMS. Select **![Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/resources-global/_corporate/images/dropdown.png)** | **Edit** beside a channel and click the Search toggle.
    
    ![Enable Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/community_managed_content_search_toggle.png)
4. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)
    
    Note If you use Experience Builder to create the site where your content appears, you must also configure the Global Search Box component after you enable search for a channel.
    
    Open your site in Experience Builder and click the Global Search Box.
5. Add the Content object to the Global Search Box component by clicking **Add**(1) and changing the object property to **Content**(2) from the dropdown.
    
    ![Global Search Box component in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_builder_global_search_box.png)
6. Save your changes. After you enable search for a channel, users can then search for all published CMS content types within that channel.
    
    ![Search bar in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/community_managed_content_search_bar.png)
    
    Set up a [content detail](https://help.salesforce.com/articleView?id=cms_customcontenttype-detailpage.htm&language=en_US) page for your custom content type so users can search for it in the site.
    
    [Connect REST API](https://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_chatter_api.htm#rn_chatter_api_resources) supports searching managed content.