---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 434023cc846b9ee0310b904926e6da1d16f14201c21b2e143ea6767192a759f2
title: Configure Attachment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_upload_attachments_in_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_upload_attachments_in_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90f7784a98191c405dc8af69da3b81be8522277ebc49f5e13b4d4f99651e53c6
description: Allow participants to upload documents such as receipts for warranty claims by including attachment questions in your survey.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Configure Attachment Questions

Allow participants to upload documents such as receipts for warranty claims by including attachment questions in your survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14520e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14520e73 ">To upload supporting documents in survey responses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14520e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

Select the file types of attachments, the maximum number of attachments, and the maximum size of each file that a participant can upload in survey responses.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important You can’t create a survey with attachment questions for anonymous users or generate a public invitation for surveys with attachment questions.

To let guest users upload files, select Allow site guest users to upload files in the General Settings page for Salesforce Files, and then define the sizes and types of files that they can upload. Add the lightning:fileUpload lightning component for guest users to upload files.

1. Create a survey or open an existing survey.
2. On a new or existing page, click **Add Question**, and then select **Attachment**.
3. To allow participants to upload attachments in a specific file format, click **Allow Only Specified File Types** and then select one or more attachment types. You can select PDF, Spreadsheet, Document, or Graphic.
    
     
    | File Type | Supported File Extensions |
    | --- | --- |
    | PDF | .pdf |
    | Spreadsheet | .csv, .ods, .xls, .xlsx |
    | Document | .doc, .docx, .odt, .txt |
    | Graphic | .jpg, .jpeg, .gif, .png |
    
    To let participants upload any type of attachment, leave Allow Only Specific File Types disabled.
4. For Maximum Attachments to Upload, select the maximum number of attachments that a participant can upload.
5. For Maximum File Size, select the maximum size of each file that a participant can upload.
6. Save and activate the survey.
    
    Participants can upload a maximum of 20 files for a single survey. These attachments can ‌either be assigned to a single attachment question or distributed across multiple attachment questions within the survey. Uploaded files are available from Files home.

View uploaded files in related survey records by adding the Files related list to page layouts.

- To view files uploaded for a survey that hasn’t been submitted, add the Files related list to the page layout of survey invitations.
- To view uploaded files of a submitted survey, add the Files related list to the page layouts of survey responses, survey question responses, or the contacts or leads related to the participant. They don’t appear in the Files related lists of survey invitations.