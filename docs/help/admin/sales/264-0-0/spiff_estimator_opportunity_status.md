---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2bbed00d1c1f7c68c6b1a383296adc56743f96a624dd441d8b5b169df758561
title: Filter Opportunities in the Salesforce Spiff Commission Estimator for Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_opportunity_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f7acede765e0924e71c99d14689369da40f3797624da8140fd08a4704d97be
description: By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Filter Opportunities in the Salesforce Spiff Commission Estimator for Quotes

By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19545e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19545e76 ">To edit Salesforce custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19545e76 ">(Salesforce) Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce as an admin with the Spiff Commission Admin permission set.
2. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
3. For Commission App Settings, click **Manage**.
4. Click **Edit**.
5. For Restrict Commission Fetch on Opportunity, enter the comma-separated opportunity stages that you want to exclude from the Spiff Commission Estimator return data.
    
    The default values are Closed Won and Closed Lost.
6. Save your changes.