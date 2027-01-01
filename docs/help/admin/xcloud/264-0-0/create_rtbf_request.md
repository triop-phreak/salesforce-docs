---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b5eea9571862727f325949276decca6158cd600aa46e94f0012339135cd895b
title: Create and Run a Right to Be Forgotten Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_rtbf_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_rtbf_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0056ad80db86e1efdd98a896a5f662429c0375b2cb76b4320f86881310fec1a
description: Create a request record and assign a policy to run on Right to Be Forgotten (RTBF) requests from your customers.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create and Run a Right to Be Forgotten Request

Create a request record and assign a policy to run on Right to Be Forgotten (RTBF) requests from your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26243e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26243e46 ">To create, edit, and run Right to Be Forgotten requests:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26243e46 ">Manage Privacy Center Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note Right to Be Forgotten requests target only the records in your Salesforce org. To target records both in your org and in Data 360, use [Privacy Requests](https://help.salesforce.com/s/articleView?id=xcloud.privacy_request_rtbf_create.htm&release=264.0.0&type=5 "Fulfill Right to Be Forgotten (RTBF) requests from your customers using Privacy Requests. Find and delete relevant records in your Salesforce org and in Data 360.") instead.

To create a Right to Be Forgotten request:

1. From the Privacy Center app home page, under Right to Be Forgotten Requests, click **Go to RTBF Requests**.
2. Select **New RTBF Request**, then enter the record ID associated with the request.
3. Select a Right to Be Forgotten Policy to apply to the request. Select a policy with the same parent object as the record you entered the ID for.
4. Submit the request. From the RTBF Request page, you can run, edit, or delete the request.
5. Select a processing method for the request.
    
    - To process the request immediately, from the RTBF Request page, select **Run Now**. The request is added to the queue for scheduled Privacy Center policies.
    
    - To automate processing, from the Privacy Center app home page, click **\+ Enable** for the Right to Be Forgotten Daily Job. To stop automated processing, click the button again.

When enabled, the daily job runs every 24 hours, typically at midnight server time. The job picks up pending requests with a Last Modified Date older than 24 hours, and then processes them one at a time.

![Right to Be Forgotten Daily Job tile on the Privacy Center app homepage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/privacy_rtbf_daily_job.png)