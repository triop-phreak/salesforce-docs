---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3157f57db479b30c1f5d3cd58623e609f737e814b765c9b8babae14837368b1
title: Generate a Salesforce Report for Amazon Connect Usage and Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_setup_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_setup_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c823d7e41a5f1bb3a5555854bfb4b6154f0ce3585566dd0a2419acf2bec5910
description: View your Salesforce org’s Amazon Connect usage, minutes, and costs, and Amazon Lex usage with Salesforce reports. Create a custom report type and then generate a report on your Salesforce org’s usage.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Generate a Salesforce Report for Amazon Connect Usage and Billing

View your Salesforce org’s Amazon Connect usage, minutes, and costs, and Amazon Lex usage with Salesforce reports. Create a custom report type and then generate a report on your Salesforce org’s usage.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162053e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">To create custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">Create and Customize Reports AND Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">To delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">Create and Customize Reports AND Manage Custom Report Type AND Modify All
              Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162053e69 ">Report Builder (Lightning Experience</td>

          </tr>
        </tbody>
      </table>

1. Create a [custom report type](https://help.salesforce.com/articleView?id=reports_defining_report_types.htm&language=en_US) for your org’s Amazon Connect usage.
    1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
    2. Click **New Custom Report Type**.
    3. Select your primary object.
        
        - To report on Amazon Connect usage (number of minutes) and costs (billing), select Salesforce Voice Usage and Cost.
        - To report on Amazon Connect metrics, select Salesforce Voice Minutes.
        - To report on Amazon Lex metrics, select Service Cloud IVR.
    4. Enter the Report Type Label and the Report Type Name. The label can be up to 50 characters long. If you enter a name that is longer than 50 characters, the name gets truncated. The name is used by SOAP API.
    5. Enter a description for your custom report type, up to 255 characters long. If you enter a name that is longer than 255 characters, the name gets truncated.
    6. For the Category, select Other Reports.
    7. For the Deployment Status, select Deployed.
    8. Click **Next**.
    9. Save your work.
2. [Build the report](https://help.salesforce.com/articleView?id=reports_build_lex.htm&language=en_US) in Lightning Report Builder.
    1. In the Reports tab, click **New Report**.
    2. Find the report type that you created in the previous step.
    3. The report opens in edit mode and shows a preview.
        
        Add fields to your report as columns, group rows columns, filter the report data, and show or hide charts. Customize your report until it shows exactly the data that you need.
        
        To create a report that shows monthly AWS services and billing charges, filter the report by Billed AWS Service, UsageMonth, and UsageYear fields. Because this report type does not include a standard date field or default date filters, you must use the UsageMonth and UsageYear columns to filter for specific time ranges. When you filter by UsageMonth and UsageYear fields, this report shows minutes and charges for the specified month and year. To understand usage measurements, filter the report by Usage Unit and Usage Quantity.
    4. When you save your work, give your report a name and a description.
    5. To view report results, click **Run**.

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US)