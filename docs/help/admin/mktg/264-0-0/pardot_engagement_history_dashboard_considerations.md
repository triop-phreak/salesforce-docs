---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a5fe6cec383d7212fa64f2295d30a2a45150ae7c1f6552be7b6b5cc21cf3d3c
title: Considerations for Engagement History Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_history_dashboard_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_dashboard_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d07196dbc0bf57599862e6a493c0e7952a648fe9430f2d63cbf650545449a28
description: When you work with Engagement History Dashboards, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Engagement History Dashboard

When you work with Engagement History Dashboards, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: Salesforce <strong>Professional</strong> (with API access), <strong>Enterprise</strong>,
              <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement <strong>Growth</strong>,
                <strong>Plus</strong>, <strong>Advanced</strong>, or <strong>Premium</strong>
                Edition</span>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Permissions and Allocations

- If you use Professional Edition, make sure that your org has the API add-on.
- Your edition determines how many user licenses are allotted to sales and marketing users.
    - Growth: 5
    - Plus: 10
    - Advanced: 20
    - Premium: 20
- To access Engagement History Dashboards and Analytics Studio, a user must be assigned both the Analytics View Only Embedded App permission set license and the Analytics View Only User permission set.
- The data inside Engagement History Dashboards originates from Account Engagement and is pushed into CRM Analytics. This data doesn’t count toward Salesforce storage limits, but records do count toward CRM Analytics data row limits.
- Connected Campaigns isn’t required to use Engagement History Dashboards, but it’s recommended for the full dashboard functionality.
- For Account Engagement Growth Edition, Engagement History can sync up to 90 days or 50 million rows of data, whichever comes first. For Account Engagement Plus, Advanced, and Premium Editions where B2B Marketing Analytics and the Prospect and Activity dataset are enabled, these features can sync up to 3 years or 35 million rows in total.
- For emails sent through Engagement Studio, the Engagement History dataset includes send data only for engagement programs that were created after December 14, 2018.

## Working with Dashboards

- The first sync is always the biggest. Allow more than 24 hours for the initial sync of metrics data. The dataset is then refreshed every 8 hours.
- Engagement History Dashboards aren’t supported in Internet Explorer 11.
- Data from unconnected campaigns is available in the dashboard, but it can’t be acted on. To click an asset or activity, the asset or activity must be related to a connected campaign. An application error appears when you attempt to interact with an item related to an unconnected campaign.
- If data is missing from the dashboard, it’s usually because there’s no data associated with the record in the given timeframe.
- Website visits come from the Engagement History dataset and have no corresponding Salesforce records.
- [Learn how to embed dashboards in Lightning pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).
- Account Engagement doesn't support parent-child campaign hierarchy. Engagement History Dashboards don't roll up activities of parent and child campaigns.

## Dashboards and Multiple Business Units

- Because of the nature of leads, contacts, and person accounts, dashboards on these records show data for only one business unit at a time.
- Dashboards on accounts, campaigns, and opportunities can show data associated with more than one business unit.
- A user’s access and sharing settings determine whether they can act on datapoints. For example, if Luz has access to only Business Unit A, the Account dashboard can show data that originates in Business Units B and C. However, she can’t open any records from B or C.

## Using the Opportunity Dashboard

- This dashboard uses activity dates to associate engagement with open opportunities.
- Reference lines appear only when an opportunity has a role assigned or when the opportunity’s dates fall within the dataset date range.
- In the Contact widget, contacts with an unassigned contact role are labeled Unspecified. If a contact has no role, it’s labeled None.
- If data is missing from the Opportunity dashboard, it’s usually because no opportunity contact roles are assigned.