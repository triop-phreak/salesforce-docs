---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f67b8a2099e9e06573cdcf72adb1d7639bcdfd99fe6734bb1239fb5c208361fd
title: Reassign the Scheduled Jobs that Generate an Automatic Sitemap Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_seo_scheduled_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_seo_scheduled_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d72cdec9f33e245b5f5884a02cfe1f329ea3bdbb43fa01dbff963ccab83f07b
description: To generate an automatic sitemap refresh, Salesforce uses an automated process called scheduled jobs. An automatic sitemap refresh requires two scheduled jobs that are associated with the account of the user who most recently published that site. If that user’s account is deactivated, the scheduled jobs can’t run, and your sitemap no longer refreshes automatically. To resume automatic sitemap refreshes, reassign the scheduled jobs that refresh the sitemap to an active or automated user account.
products:
  - Experiences
release: "264"
---
# Reassign the Scheduled Jobs that Generate an Automatic Sitemap Refresh

To generate an automatic sitemap refresh, Salesforce uses an automated process called scheduled jobs. An automatic sitemap refresh requires two scheduled jobs that are associated with the account of the user who most recently published that site. If that user’s account is deactivated, the scheduled jobs can’t run, and your sitemap no longer refreshes automatically. To resume automatic sitemap refreshes, reassign the scheduled jobs that refresh the sitemap to an active or automated user account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;release=264.0.0&amp;type=5">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115878e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115878e76 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115878e76 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a
                member of the site AND an experience admin or publisher in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115878e76 ">To edit a scheduled job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115878e76 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Scheduled Jobs, and then select **Scheduled Jobs**.
2. Find the scheduled jobs with job names that start with CommIncrementalSitemapJob or CommSitemapJob and that list the inactive user in the Submitted By column.
3. Next to the `CommIncrementalSitemapJob` and `CommSitemapJob` scheduled jobs submitted by the inactive user, click **Del**.
4. Republish all sites for which you deleted the scheduled jobs.
    
    The scheduled jobs are associated with the user who republishes the site. When you associate the scheduled jobs with an automated user account, you ensure that a deactivated user account can’t affect your automatic sitemap refreshes again.
    
    To associate the scheduled jobs with an automated user account of an active user, after you delete the scheduled jobs, visit the site’s sitemap.xml file. To view the sitemap.xml file, navigate to https://site\_URL/s/sitemap.xml for Aura sites or https://site\_URL/sitemap.xml for LWR sites.

If you have more than one site, repeat these steps for all `CommIncrementalSitemapJob` and `CommSitemapJob` scheduled jobs that list the inactive user in the Submitted By column.