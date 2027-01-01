---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9cbce23a107b1dd757572428b4344131eb334a343b8f41f678d24d00ed35330
title: "Dashboard: Top Referrals"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_referrals_management_app_top.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_referrals_management_app_top.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6414b59cbfd33296df55c995a65896a490ef51078bba07140c733f7f63c211b9
description: Get complete visibility into the referral pipeline and compare incoming and outgoing referrals. Slice the data across dimensions like specialty and service type.
products:
  - Health
release: "264"
---
# Dashboard: Top Referrals

Get complete visibility into the referral pipeline and compare incoming and outgoing referrals. Slice the data across dimensions like specialty and service type.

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

- Compare metrics for Incoming Referrals and Outgoing Referrals (1).
- Outgoing referrals originate from your org. Incoming referrals originate from outside your org.
- Use filters to narrow in on referrals that most interest you (2).
- Scan key metrics about referral statuses (3).
- Use charts to analyze which specialty and service types need attention (4). For incoming referrals, you can focus on internal referrals that originate from your org or external referrals that originate from outside your org.

![Top Referrals dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_referral_management_app_top.png)

The dashboard relies on data from clinical service requests. If information is missing from clinical service requests, widgets that use that information appear empty.