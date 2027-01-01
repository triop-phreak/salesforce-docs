---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4c999f413272f576ca431ad052bbae3464e96231a4de886572bdd9025238122
title: View Care Observations and Remote Monitoring Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_view_rm_charts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_view_rm_charts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 061c3f275edac78b3302d9a578c619b8a3041de7f3449f4408efb2fad2496a59
description: Care coordinators remotely monitor health metrics by viewing care observation data and remote monitoring charts on the patient’s account page. Remote monitoring charts provide biometric data and health metrics such as heart rate, blood glucose levels, and weight, which help care coordinators track and analyze patient health.
products:
  - Health
release: "264"
---
# View Care Observations and Remote Monitoring Charts

Care coordinators remotely monitor health metrics by viewing care observation data and remote monitoring charts on the patient’s account page. Remote monitoring charts provide biometric data and health metrics such as heart rate, blood glucose levels, and weight, which help care coordinators track and analyze patient health.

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

With remote monitoring charts, care coordinators can quickly identify healthcare gaps and correlate care metrics over time. You can view healthcare statistics such as the target completion percentage, average for the selected period, and change in care observations from the past. When a patient’s biometric data is out of track, care coordinators can proactively engage with patients by using autocreated tasks, care gaps, or cases.

## View Care Observation Data by Using Charts

1. On the patient’s account page, in the Chart Metrics list on the Remote Monitoring Charts component, select the chart metrics that you want to view. You can view up to 5 charts at a time.
2. Select the period for which you want to view the care observations and care metrics target data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The remote monitoring chart shows data for an account only if the related care observation's Effective Date and Time is within the past 90 days.

## View Care Observation Data Without Charts

1. On the patient’s account page, click the **Related** tab.
2. Click **Care Observations** and view the data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Creating list views for care observations isn’t supported.