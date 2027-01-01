---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b82de44c7523b77d80eaaede7a2409450c1d2e6eb47c7186b0922bf97da396
title: Enable GEO to Make Site Pages More Discoverable by AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_seo_geo.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_seo_geo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 356e43783ceecb41a271774fbabff2eb91bdc129c7d6d08bbced8d4f1d021bef
description: To make public site pages more discoverable by AI-powered search engines and enhance the precision of generated answers, enable generative engine optimization (GEO) in Experience Builder. When you enable GEO, AI bots can request content snapshots of your site’s pages to generate answers more effectively.
products:
  - Experiences
release: "264"
---
# Enable GEO to Make Site Pages More Discoverable by AI

To make public site pages more discoverable by AI-powered search engines and enhance the precision of generated answers, enable generative engine optimization (GEO) in Experience Builder. When you enable GEO, AI bots can request content snapshots of your site’s pages to generate answers more effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. This feature isn’t supported in Government Cloud.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;release=264.0.0&amp;type=5">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34897e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34897e78 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34897e78 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Before you enable GEO for your site, review the AI bots listed in [SEO for Experience Builder Sites FAQ](https://help.salesforce.com/s/articleView?id=experience.networks_seo_faq.htm&language=en_US&type=5). When you enable this feature, you automatically opt in to all listed web crawlers.

1. In Experience Builder, open the SEO tab in Settings.
2. Enable **Provide content snapshots of public site pages when requested by AI bots**. ![GEO setting in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/seo_geo.png)
3. Publish your site to make your changes live.

After you publish the site, it can provide content snapshots of public site pages when requested by AI bots.

#### See Also

- [Provide Search Engines with Fresh Content Snapshots](https://help.salesforce.com/s/articleView?id=experience.networks_seo_snapshot.htm&release=264.0.0&type=5 "Experience Builder sites in your production org use the Content Snapshot service to generate SEO optimized HTML for web crawlers such as Googlebot, and content sharing platforms such as Facebook. The concept is common to single-page application frameworks known as dynamic rendering. Salesforce takes a snapshot when you make changes to your site’s publicly available content. This functionality works well for most updates. But let’s say you update a page with time-sensitive information, such as price changes for a flash sale. Instead of waiting, you can take a manual snapshot once every 24 hours to refresh the page content served to search engines.")
- [SEO for Experience Builder Sites FAQ](https://help.salesforce.com/s/articleView?id=experience.networks_seo_faq.htm&release=264.0.0&type=5 "Answers to common questions about using SEO in your Experience Builder site.")