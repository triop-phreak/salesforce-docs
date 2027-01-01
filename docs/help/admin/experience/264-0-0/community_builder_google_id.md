---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c308c614cdfad8f8a80d56a3c37d7ea755127b2c5105a2a30d7d01a96e5a6331
title: Track Site Users with Your Google Analytics Tracking ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_google_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_google_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e910a258e4786f62082261a8747502c127deee355534d3eb12405838584d89d1
description: Add your Google Analytics™ tracking ID to track page views. Enable access to your Salesforce data for deeper insights. Then, adjust your pages to more accurately reach your customers.
products:
  - Experiences
release: "264"
---
# Track Site Users with Your Google Analytics Tracking ID

Add your Google Analytics™ tracking ID to track page views. Enable access to your Salesforce data for deeper insights. Then, adjust your pages to more accurately reach your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61073e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61073e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61073e70 ">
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

To track using Google Analytics:

1. In Experience Builder, click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_settings.png) on the left sidebar and click **Advanced**.
2. Enter your Google Analytics tracking ID.
    
    ![Google ID in Experience Builder Advanced Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_google_id.png)
3. To track user types, user IDs, and search activity, enable **Let Google Analytics access your Salesforce data for deeper insights into search activity**.
4. To enable the masking of IP addresses on the Google server side, which helps with privacy compliance or concerns, **Use IP Anonymization**.
5. To enable the service, publish the site.

Your site’s analytics data streams directly to the Google Analytics service where you can review and interpret it.

After you’ve set up Google Analytics to integrate with your data, you can [create your own reports](https://support.google.com/analytics/answer/1151300?hl=en).

For developers of custom Lightning components, we provide the `global forceCommunity:analyticsInteraction` event. Use this event to track events triggered by the custom component.

- **[Configure Google Analytics™ for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_google_analytics_setup.htm&release=264.0.0&type=5)**  
    Set up Google Analytics to track user IDs, user types, and search activity so that users can pull this information into meaningful reports.

#### See Also

- [_Lightning Components Developer Guide_: forceCommunity:analyticsInteraction](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_forceCommunity_analyticsInteraction.htm)