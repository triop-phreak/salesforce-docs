---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7175d8f8811bff58797cc65695305fd8b7a3318ef3cb303eb33342f6e56396f1
title: Improve Experience Cloud Site Performance with Browser Caching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5efb577b667576db953f8d1caee243fa17731884642ce056ed9048e6e586bfbc
description: If you use many components in your Experience Builder site, you can improve your site’s performance with browser caching. Performance is about the same for the first page load, but subsequent page loads are faster. The cache is encrypted and secure.
products:
  - Experiences
release: "264"
---
# Improve Experience Cloud Site Performance with Browser Caching

If you use many components in your Experience Builder site, you can improve your site’s performance with browser caching. Performance is about the same for the first page load, but subsequent page loads are faster. The cache is encrypted and secure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122634e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122634e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122634e70 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The **Enable secure and persistent browser caching to improve performance** setting enables browser caching of your site’s Lightning components. It’s enabled by default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To cache your site’s Visualforce pages on your end users’ web browsers, disable the site-level setting: **Cache public Visualforce pages**. For more information on caching your site’s Visualforce pages, see Configure Site Caching in Salesforce Help.

To verify that the **Enable secure and persistent browser caching to improve performance** setting is enabled:

From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.

![Enable secure and persistent browser caching to improve performance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_cache.png)

#### See Also

- [Configure Site Caching](https://help.salesforce.com/s/articleView?id=platform.sites_caching.htm&type=5&language=en_US)