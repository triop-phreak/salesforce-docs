---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 271d49e6043c04e411446c7332a842d40c6003705baf05f4915d3d31ed04efbc
title: Monitor Background Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/monitoring_background_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.monitoring_background_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b6c9ef8a116a935249de9944e8590156835127a35d54353596024450d39b68
description: You can monitor background jobs in your organization, such as when parallel sharing recalculation is running.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitor Background Jobs

You can monitor background jobs in your organization, such as when parallel sharing recalculation is running.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113421e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113421e80 ">To monitor background jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113421e80 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Parallel sharing recalculation helps larger organizations to speed up sharing recalculation of each object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can only monitor background jobs on this page. Contact Salesforce to abort a background job.

1. From Setup, in the Quick Find box, enter Background Jobs, and then select **Background Jobs**.
2. Review details of background jobs, which include a percentage estimate of the recalculation progress.
    - The **Job Type** column shows the background job that’s running, such as Organization-Wide Default Update.
    - The **Job Sub Type** column shows the affected object, such as Account or Opportunity, or the phase of the recalculation process, such as Person Account Access, Associated Portal Account Access, or Parent Account Access.

When the Job's **Status** is listed as Completed, sometimes additional operations must still finish before the changes are reflected in your organization. Depending on the operation, this process can take significant time.