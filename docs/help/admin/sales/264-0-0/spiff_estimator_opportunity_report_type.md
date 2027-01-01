---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54d8707e5397987c15dbe411ee1c1f8ef5e239a1aa82daf54a6b4a3cefa4de28
title: Create a Custom Report Type for Opportunity Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_opportunity_report_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_report_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbf43cbc71a1e150a2ba13d16603b1853d345dfee00a4c8ef7f2660b741543b1
description: If the default custom report type, Opportunities with Spiff Estimated Commission Data, that the Salesforce Spiff Commission Estimator provides doesn't suit your needs, create your own custom report type for commission reporting. Use Opportunity as the primary object and the Spiff Commission Data custom object as the secondary object.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Custom Report Type for Opportunity Commissions

If the default custom report type, Opportunities with Spiff Estimated Commission Data, that the Salesforce Spiff Commission Estimator provides doesn't suit your needs, create your own custom report type for commission reporting. Use Opportunity as the primary object and the Spiff Commission Data custom object as the secondary object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64286e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64286e76 ">To create Salesforce report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64286e76 ">(Salesforce) Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce as an admin with the Spiff Commission Admin permission set.
2. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
3. Click **New Custom Report Type**, enter these details, and then click **Next**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d64286e127-option" id="d64286e131">Primary Object</th><td style="vertical-align:top;" headers="d64286e127-desc d64286e131">Opportunities</td></tr><tr class=""><th style="vertical-align:top;" headers="d64286e127-option" id="d64286e140">Report Type Label, Report Type Name, Description</th><td style="vertical-align:top;" headers="d64286e127-desc d64286e140">Any value</td></tr><tr class=""><th style="vertical-align:top;" headers="d64286e127-option" id="d64286e149">Store in Category</th><td style="vertical-align:top;" headers="d64286e127-desc d64286e149">Opportunities</td></tr></tbody></table>
4. On the Define Report Records Set page, click **Click to relate another object**.
5. From the Select Object dropdown menu, select **Spiff Commission Data**.
6. Save your changes.

The custom report type is available to use in reports.

#### See Also

- [Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_overview.htm&type=5&language=en_US)