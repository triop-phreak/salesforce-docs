---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96efcdbfc9379f3008f15854560e6db9bfb26c1cb0cb77d9598297a13176b108
title: Delete a Report's Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_schedule_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60ee7a498ec17732339e3d49bd7ffc7068c5f9805833aff418c058a6530f69d
description: Select a scheduled report and unschedule it to delete its scheduled run.
products:
  - Cross Cloud
release: "264"
---
# Delete a Report's Schedule

Select a scheduled report and unschedule it to delete its scheduled run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14420e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14420e81 ">To schedule reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14420e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Schedule Reports</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

 [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png) Tips for Scheduling Reports (Salesforce Classic)](https://salesforce.vidyard.com/watch/nwimtyjbnNYnMJf7gdtl-g)

1. On the Reports tab, click the name of the scheduled report.
2. Click **Schedule Future Runs** from the **Run Report** dropdown menu.
3. Click **Unschedule Report**.
    
    The run schedule for the report is canceled and _not_ sent to the Recycle Bin.

#### See Also

- [Manage a Report’s Schedule](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_manage.htm&release=264.0.0&type=5 "Create, change, view, or delete a scheduled report from the Schedule Report page.")