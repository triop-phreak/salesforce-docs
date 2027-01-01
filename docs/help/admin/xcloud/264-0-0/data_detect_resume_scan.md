---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73916473beaf9da2064a747d652378747a2077a4f43508f278ed9656d2f1d88
title: Resume a Scan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_resume_scan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_resume_scan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8388babea7267c1b573ebee1f4029b5dd7fb46e29dc33fab4ee9a88105eb72e
description: Resume scans that skipped, timed out, completed with errors, or you’ve stopped. Resume the scan to finish scanning the remaining records without running a new scan and scanning records that already have results.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Resume a Scan

Resume scans that skipped, timed out, completed with errors, or you’ve stopped. Resume the scan to finish scanning the remaining records without running a new scan and scanning records that already have results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136035e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136035e74 ">To resume a stopped scan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136035e74 ">Manage user access to Data Detect feature</td>

          </tr>
        </tbody>
      </table>

1. Open the scan policy.
2. From the Scan Status card, click **Resume Scan**.
3. Click **Resume Scan**.

The scan resumes where it stopped.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Changes made to the policy after the scan stopped don't apply.