---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa2ba935052f58071fb53434425fa545221d4335ecd6245f78c87631619c9b1b
title: Enable AnalyzeID for Photo Identification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/document_automation_enable_analyzeid_for_photo_identification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.document_automation_enable_analyzeid_for_photo_identification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d7fa562ab438e6523c362a7fe89d71cbdb9aa7c019ed2ca0c99a5765937c92
description: AnalyzeID is a specialized API within Amazon Textract that extracts data from photo identification such as U.S. driver’s licenses and passports. Enabling this API allows for more accurate extractions with Intelligent Document Automation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable AnalyzeID for Photo Identification

AnalyzeID is a specialized API within Amazon Textract that extracts data from photo identification such as U.S. driver’s licenses and passports. Enabling this API allows for more accurate extractions with Intelligent Document Automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244e41 ">To use AnalyzeID:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244e41 ">
              <p style="margin-bottom:0;">CRUD access to Received Document and Received Document Type objects</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Intelligent Form Reader, and then select **Intelligent Form Reader**.
2. Click **Edit Settings**.
3. In the Edit Global Content Extraction Settings, Select **Amazon Textract Analyze ID**.
4. **Save** your work.
5. In Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
6. Click **New Document Type**.
7. Enter a Label.
8. Enter a Name. The name must begin with a letter. Enter only alphanumeric characters and underscores. The name can’t include two underscores at the end.
9. Select **Is Active**.
10. Provide a description.
11. Select Identity Document as the Form Type.
12. **Save** your work.

Now when the user is transforming a received document they can select this document type and use the AnalyzeID API.