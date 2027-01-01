---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a007f5a07e28e0086a5187360e8768d73e78ac1c5f90c804d3668eeababd88f1
title: "Dashboard: Referrals Performance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_referrals_management_app_efficiency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_referrals_management_app_efficiency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb773e57ddf825562819f464c427a32b916c721cf2c2ad24d459dfb5a7f9f84
description: Analyze the efficiency of your referral processes. Understand the amount of time it takes your team to convert referrals to patients, and assess whether you have enough resources to manage incoming and outgoing referrals.
products:
  - Health
release: "264"
---
# Dashboard: Referrals Performance

Analyze the efficiency of your referral processes. Understand the amount of time it takes your team to convert referrals to patients, and assess whether you have enough resources to manage incoming and outgoing referrals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Keep in mind that your Salesforce admin can customize components so your dashboard can look different than our example.

- Use filters to narrow in on referrals that most interest you (1).
- Compare the referral inflow, completion, and cumulative backlog over months, weeks, or days (2). Use predictive analytics to assess your team’s capacity to process referrals (3).
- Understand the average number of days referrals remain in a given status. Hover over chart elements and use heatmaps to view the distribution of referrals across days (4).
- Click > to switch between the backlog visualization and an analysis of referral intake sources such as faxes, emails, and web forms (5).

![Referrals Performance dashboard with Referral Trend Analysis widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_referral_management_app_efficiency_backlog.png)

![Referrals Performance dashboard with Referrals by Source widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_referral_management_app_efficiency_source.png)

The dashboard relies on data from clinical service requests. If information is missing from clinical service requests, widgets that use that information appear empty.