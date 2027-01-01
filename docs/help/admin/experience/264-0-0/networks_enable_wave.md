---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4505e00204126d1dc6c7995a60615e85ae111939068b556cd7d83e47ee6db10
title: Enable Analytics in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_wave.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_wave.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c63b0be33536348cff0164de6f2b03c039f486c67c7ff5ad3616e37f8e421daf
description: Enable Analytics for Experience Cloud sites to allow your partner and customer users to view and explore Analytics dashboards.
products:
  - Experiences
release: "264"
---
# Enable Analytics in Your Experience Cloud Site

Enable Analytics for Experience Cloud sites to allow your partner and customer users to view and explore Analytics dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Experience Cloud is available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Analytics is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <a href="https://help.salesforce.com/apex/HTViewHelpDoc?id=bi_tutorials.htm&amp;language=en_US" target="_blank"><strong>Developer</strong> Edition</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40878e91">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">To create, customize, or activate an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">
              <p>Create and Set Up Experiences</p>
              <p style="margin-bottom:0;">AND is a member of the site they’re trying to
                update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">To modify Analytics settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">Analytics Growth permission set license with <span>Manage Analytics</span>
              permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">To view, explore, and share embedded Analytics dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40878e91 ">Analytics for Communities permission set license with View Analytics on
              Experience Cloud Site Pages permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Only users with a Customer Community Plus, Partner Community, or Lightning External Apps Plus license can use this feature. This feature is supported in Experience Cloud sites but not in portals.

To share Analytics dashboards in your Experience Cloud site, complete the following steps.

1. Set up Analytics in your Salesforce org, as described in the [Set Up the CRM Analytics Platform](https://help.salesforce.com/apex/HTViewHelpDoc?id=bi_help_setup.htm&language=en_US) section.
2. Enable Analytics for Experience Cloud and set up site members. See [Enable CRM Analytics for Experience Cloud Sites](https://help.salesforce.com/apex/HTViewHelpDoc?id=bi_setup_communities_enable.htm&language=en_US).
3. In Analytics, create dashboards and save them in an Analytics app. Designate that app for sharing with the community. For more information about working with Analytics, refer to the [Analytics Library](https://help.salesforce.com/apex/HTViewHelpDoc?id=bi.htm&language=en_US).
4. Embed your Analytics dashboards using either [Experience Builder](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_community_builder.htm&type=5&language=en_US) or [Visualforce](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_community_vf.htm&type=5&language=en_US).
5. From the Analytics app containing your dashboards, give access to site members by selecting **Share**. In the Share dialog, select **Enable sharing with Communities**. Invite site partners and customers to share the app.

For more information, see [Share CRM Analytics in Experience Cloud](https://help.salesforce.com/apex/HTViewHelpDoc?id=bi_app_communities.htm&language=en_US).