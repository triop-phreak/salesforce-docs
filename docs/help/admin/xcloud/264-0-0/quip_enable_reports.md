---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1dd6cf06b9b57e912c5bf7c15a4457e229feee3417284b667218a9028d8efdc
title: Enable Live Salesforce Reports in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_enable_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_enable_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aedb928547e3be66c8d1f5e3e706d59bcd8d7bb1a3e3672569b910dccd77a2bc
description: To add live Salesforce reports in a document, enable Salesforce reports. Reports are enabled by default.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Enable Live Salesforce Reports in Quip

To add live Salesforce reports in a document, enable Salesforce reports. Reports are enabled by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31915e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31915e52 ">To enable reports in Quip:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31915e52 ">Run Reports</td>

          </tr>
        </tbody>
      </table>

Only a Quip admin can enable Salesforce reports in Quip.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. Enable **Salesforce Reports in Quip**.
    
    ![Salesforce reports in Quip toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_enable_reports_toggle.png)
5. Click **Turn On**.

After you turn on reports in Quip, users can enter @Salesforce Report to add live Salesforce reports to their documents. If you disable Salesforce reports in Quip, existing reports become spreadsheets and don’t sync with the latest Salesforce data, and users can’t add new Salesforce reports.