---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfbda0d0f19924cb5eea54c51f1ee85a54c607138967260d7051e187c53ca001
title: Create Reports from Data Classification Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_classification_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_classification_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8397fe76b4551a235aa273c9ced467b3defe334ee552922da69738cb2a04cc1
description: Run reports to help meet your data management policies.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Reports from Data Classification Metadata

Run reports to help meet your data management policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175315e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175315e63 ">To edit or view data classification fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175315e63 ">Customize Application or Modify Data Classification</td>

          </tr>
        </tbody>
      </table>

1. To expose the metadata fields, [create a custom report type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US). From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
2. Click **New Custom Report Type**.
3. For Primary Object, select **Entity Definition**.
4. Fill in the remaining fields and click **Next**.
5. [Add a child object](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US). Click the box under the primary object and select **Field Definitions**.
6. Click **Save**.
7. Exit Setup and click the Reports tab.
8. Build a report in [Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US) or [Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&type=5&language=en_US) using the report type you made.