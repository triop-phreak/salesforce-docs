---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c70b8beda10c418ded7b57c1918b53726598b86a268c38283343bb717490d3c7
title: Set Up Intelligent Document Reader for Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_intelligent_document_reader_for_net_zero_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_intelligent_document_reader_for_net_zero_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ad7530fb3bf8d7d65aefcc2215fdc5b12e974364e372e9789711ecc497b8b2
description: Intelligent Document Reader uses optical character recognition (OCR) to extract data with Amazon Textract, which is associated with your Amazon Web Services (AWS) account. You specify the document type, upload the form, and map the form’s fields to a Salesforce object’s fields. You can then use the extracted information to create or update record fields or to verify data that’s already in the application. For example, you can upload your utility bills and map data into Net Zero Cloud objects. You can then check the energy consumption of a building against the energy consumption in its utility bill.
products:
  - Net Zero
release: "264"
---
# Set Up Intelligent Document Reader for Net Zero Cloud

Intelligent Document Reader uses optical character recognition (OCR) to extract data with Amazon Textract, which is associated with your Amazon Web Services (AWS) account. You specify the document type, upload the form, and map the form’s fields to a Salesforce object’s fields. You can then use the extracted information to create or update record fields or to verify data that’s already in the application. For example, you can upload your utility bills and map data into Net Zero Cloud objects. You can then check the energy consumption of a building against the energy consumption in its utility bill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Intelligent Document Reader is available with the Intelligent Document Reader add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4954e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">To enable Intelligent Document Reader:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4954e78 ">System administrator profile</td>

          </tr>
        </tbody>
      </table>

1. Confirm that you have an Amazon Web Services (AWS) account and the required licenses.
    
    See [Amazon Web Services (AWS) account](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_aws_account.htm&type=5&language=en_US).
2. To upload documents and process them, assign users the Intelligent Document Workspace User permission set.
3. To create document checklist items that help manage file uploads and approvals, assign users the Document Checklist permission set.
4. To use optical character recognition to automatically extract data with Amazon Textract using your AWS account, set up Intelligent Document Reader.
    
    See [Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader.htm&type=5&language=en_US).

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)