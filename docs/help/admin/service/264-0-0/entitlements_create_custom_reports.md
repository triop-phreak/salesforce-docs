---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d901d8d96d456b44492b0d34bade9d669d7165f39d9c5fa0e47087da3f451753
title: Create Custom Reports with the Case Milestones Report Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_create_custom_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_create_custom_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231b7c43c4af54055897fc73219267455728be765c1fb3f0b4e6d96de0438f3a
description: Create custom reports for cases with or without milestones from scratch to suit your business needs with the Case Milestones report type. This report type helps you generate reports related to case milestone fields, enabling you to track and analyze SLA violations and entitlements efficiently. This report type also helps you analyze how an SLA has performed in the past, so you can make decisions more easily.
products:
  - Service Cloud
release: "264"
---
# Create Custom Reports with the Case Milestones Report Type

Create custom reports for cases with or without milestones from scratch to suit your business needs with the Case Milestones report type. This report type helps you generate reports related to case milestone fields, enabling you to track and analyze SLA violations and entitlements efficiently. This report type also helps you analyze how an SLA has performed in the past, so you can make decisions more easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166052e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166052e57 ">To create or update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166052e57 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
2. On the Report Types page, click **New Custom Report Type**.
3. Under Report Type Focus, select **Case Milestones** as the primary object.
4. Enter Identification information.
5. Click **Next** and then **Save**.
6. To edit the properties of this report type, under Fields Available for Reports, click **Edit Layout**.
    1. To add fields to the report type, click **Add fields related via lookup**.
    2. To create another section in this report type, click **Create New Section**. Name the section and click **OK**.
    3. To add fields to the new section, drag fields from the Case Milestones list.
    4. To set a field as default, click the field from the available list. Select the **Default Column** checkbox and then click **OK**.
    5. Save the properties.
7. To generate custom reports by using this report type, from the App Launcher, go to **Reports**, and then select **New Report**.
8. Select the report type you created by using the **Case Milestones** object and save.