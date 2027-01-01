---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cade4fc866a3e6707fc416763d7a912760363332f4c7b6997b960d006a0760da
title: Turn Off the Quick Save Reminder in the Salesforce Spiff Commission Estimator for Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_quote_quick_save.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_quote_quick_save.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c599a4896f3f7802cdcedf9c7a9c8153eab897869ed1c799b160751407c732e
description: By default, the Salesforce Spiff Commission Estimator shows an alert message in the Quote Line Edtior when a sales rep clicks the Estimate Commission button. The message reminds them to click Quick Save before making a server call. You can turn off this message.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Turn Off the Quick Save Reminder in the Salesforce Spiff Commission Estimator for Quotes

By default, the Salesforce Spiff Commission Estimator shows an alert message in the Quote Line Edtior when a sales rep clicks the Estimate Commission button. The message reminds them to click Quick Save before making a server call. You can turn off this message.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37647e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37647e76 ">To edit Salesforce custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37647e76 ">(Salesforce) Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Commission App Settings, click **Manage**.
3. Click **Edit**.
4. Turn off **Show Quick Save Alert Message**.
5. Save your changes.