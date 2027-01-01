---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b89bb5ca9b5a9720743b92090069da5d3126132939b1f116911294ecfcebd86
title: Archive a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_archive_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_archive_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c90660797ec926da60354374f4411093ac81f63a3678d116238ebf58695e7d9
description: Archive an inactive site so that users can no longer access it. You must deactivate a site before you can archive it.
products:
  - Experiences
release: "264"
---
# Archive a Site

Archive an inactive site so that users can no longer access it. You must deactivate a site before you can archive it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9415e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9415e79 ">To archive an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9415e79 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Digital Experiences app from the App Launcher.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note To update visibility and tab settings for profiles you want to have access to the Digital Experiences app and the All Sites page, see [Enable Access to the Digital Experiences App](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_start_using.htm&type=5&language=en_US).
2. Click **View All** in All Sites.
3. Click the name of the site you want to archive.
4. On the site detail page, click **Archive**.
5. Click **Archive** again.

![Archive button on the Site Detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/archive_site.png)

Your site is archived. If you change your mind, you can unarchive it. However, if you discontinue a license for a product that you no longer use, for example a B2B or D2C Commerce license, you must deactivate and archive any site that depends on that license, such as a storefront.

- **[Considerations for Archiving a Site](https://help.salesforce.com/s/articleView?id=experience.networks_archive_sites_considerations.htm&release=264.0.0&type=5)**  
    Before you archive a site, consider what types of sites can be archived, and the impact that archiving might have on users.

#### See Also

- [Deactivate Your Site](https://help.salesforce.com/s/articleView?id=experience.networks_unpublish.htm&release=264.0.0&type=5 "Deactivate your site when you add or remove members; add, remove, or rearrange tabs; change the color scheme; or change the URL. You also must deactivate a site before you can archive it.")