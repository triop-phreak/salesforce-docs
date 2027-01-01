---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0061683f17113de297561c67366840ab60002e8ee9d6c272cb009039146f5e3
title: Import Quote Line Items from a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_user_import_lines_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_import_lines_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8fcf465560401697b0218d144f9f5c75dfc180a6a76bcd0302fd0410a52425b
description: Create quotes faster by importing quote line items from CSV files. After the import completes, configure the products and view the prices.
products:
  - Revenue Cloud
release: "264"
---
# Import Quote Line Items from a CSV File

Create quotes faster by importing quote line items from CSV files. After the import completes, configure the products and view the prices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179805e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179805e71 ">To download the CSV template file and import quote line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179805e71 ">Advanced CSV Data Import permission set</td>

          </tr>
        </tbody>
      </table>

To import quote line items, download the CSV template, add your data, and upload the file to your quote record.

1. Open a quote record page.
2. Click **Import Lines**.
3. Click **Download CSV Template** to receive a template containing headers.
4. Add quote line items to the downloaded template.
5. Click **Upload Files**.
6. Browse and select your file, and then click **Open**.
7. Click **Import**.

- If the process completes or fails, receive a notification.
- If the import fails, access Revenue Transaction Error Log records from the related list on the quote to identify and fix issues.
- Configure quote line items and make any other necessary changes to the quote after a successful import.
- If the file upload doesn't complete and the Done button remains disabled, see [Understanding "Query Non Vetoed Files" Permission and File Access](https://help.salesforce.com/s/articleView?id=004517924&type=1&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning Transaction Management suspends all actions on the quote while the import is in progress.

- **[Considerations for Creating a CSV File](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with recommendations, supported products, required fields, and limits before creating your file.