---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944445a9f8875e9592a7dcbc4cc3eb42d78a7b7653bc5b93f00b93e8d3d1369d
title: View Data Detect Scan Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_view_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_view_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9f95928f8b62bb4f54804ad549a3d444b265b6e2694f78c5d3a7843b9d23da4
description: You can view your results for any detected sensitive data with Data Detect.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Data Detect Scan Results

You can view your results for any detected sensitive data with Data Detect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115013e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115013e77 ">To create, edit, and view Data Detect policies</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115013e77 ">Manage user access to Data Detect feature</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Users can only view and scan objects that they have access to. For selected objects, Data Detect scans ‌these fields: text, Long Text, Long Text Area, and rich text (only plain text is scanned for sensitive information) in Standard and Custom objects.

1. After the scan is complete, you can navigate to the Job Sessions tab, or locate the email that you received with the link and select See my scan results in the email to see the specific Data Detect Job Session tab. If there’s no sensitive data detected or there is an technical error, you’re shown a relevant message.
2. After you've started a scan, you can view the status of a policy scan by selecting the job session under Job Session Name from the Data Detect Job Sessions. You can view up to 200 results per field in the dashboard directly.
3. From here, you can select a tab to view Aggregate Results or Scan Results. Use the Aggregate Results to help make it easier to identify trends, patterns, and areas of high risk from the summary of data. Use Scan Results to drill down to specific pieces of sensitive data
4. The Scan Results page offers a comprehensive report of the scan scope (objects, fields, and records scanned) and a detailed breakdown of detected sensitive data types. You can drill down into specific instances and update field classification based on the findings.
    1. Select **Download Scan Results** to download your results into a .CSV file. The first ten million results are contained within the .CSV file.
    2. If your total result count exceeds this limit, use **Copy SOQL Query** to download all scan results so that you can act on them outside of Data Detect.