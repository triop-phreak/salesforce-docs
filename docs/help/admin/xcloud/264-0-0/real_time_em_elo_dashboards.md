---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f11090c38311f07e8a6c4f9f218ccecfa65b127107dde276e8db4406052a6ac
title: Event Log Objects Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_elo_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33dc939127c4a230199171b7381316264a478d485ba4d2f62cc1ca85ca013497
description: "The new suite of analytic dashboards provide deep, actionable insights across the three critical sectors of an organization: Platform Performance, Data Security, and User Adoption. By providing unprecedented visibility into org activities, users can shift from reactive problem-solving to proactive platform management."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Event Log Objects Analytics

The new suite of analytic dashboards provide deep, actionable insights across the three critical sectors of an organization: Platform Performance, Data Security, and User Adoption. By providing unprecedented visibility into org activities, users can shift from reactive problem-solving to proactive platform management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Available in: Salesforce Classic (not available in
            all orgs), and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,
            <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Requires Salesforce Shield or Salesforce Event
            Monitoring add-on subscriptions.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">User Permissions Needed:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">To query and view event log object data: </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">View Event Log Object Data</p>
          </td>

        </tr>
      </tbody>
    </table>

Enabling Event Log Objects Analytics involves a few key configuration steps to grant the necessary permissions and deploy the templated app within Analytics Studio. Perform the following:

1. Assign the Event Monitoring User permission set.
2. Assign the Event Monitoring Analytics Admin or Event Monitoring Analytics User permission set license.
3. Make sure that Analytics Studio is enabled.
4. Go to Analytics Studio. On the Home Page, click **Create**, and then click **App**.
5. Search for and select Event Monitoring Event Log Objects Analytics, and then click **Continue**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note As of Summer '26, the Event Monitoring permissions are required for every user trying to access ELO Analytics. Previously, only one admin was required to have the permissions.

- **[Performance & Health Analytics](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_performance_health_dashboards.htm&release=264.0.0&type=5)**  
    These analytic dashboards focus on proactively identifying, troubleshooting, and resolving performance bottlenecks to ensure platform stability. Users can pinpoint specific slow Lightning pages, inefficient Apex code, and problematic API integrations, allowing them to optimize the user experience.
- **[Threats & Access Analytics](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_threats_access_dashboards.htm&release=264.0.0&type=5)**  
    This analytics dashboard monitors for threats, such as session hijacking, credential stuffing, high-risk activities, data exfiltration, and authentication patterns. Highlighting these risks and activities allows users to respond quickly to threat incidents and simplify compliance audits.
- **[User Behavior & Adoption Analytics](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_user_behavior_adoption_dashboards.htm&release=264.0.0&type=5)**  
    This analytic dashboard provides deep insight into how users are engaging with an application, which features they use most, where they get stuck, providing valuable data for driving adoption and refining training.