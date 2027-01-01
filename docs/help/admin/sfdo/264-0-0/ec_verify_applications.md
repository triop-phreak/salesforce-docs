---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1433570c35222aaea66f14f0e8826ecebc2e2b9b78256e3e89e7111118f849c1
title: Verify Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_verify_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_verify_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ef754c03bed863e38c94884bc62d323601b446fae95021173fe4a4250244437
description: When you verify an application, you look at the data and documents that the applicant has provided and check them for completeness.
products:
  - Education
release: "264"
---
# Verify Applications

When you verify an application, you look at the data and documents that the applicant has provided and check them for completeness.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112541e40">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112541e43">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112541e40 ">To verify applications:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d112541e43 ">
              <p>Education Cloud Full Access </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Limited Access</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

The items that an applicant submits depend on your institution's requirements and can include transcripts, letters of recommendation, and more. Use the Admissions Console or Reviewer Console as your starting point, then open individual application records.

- **[Get Oriented with the Verification Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_verify_applications.htm&release=264.0.0&type=5)**  
    The verification page neatly organizes application materials for your review.
- **[Accept, Reject, or Update a Requirement](https://help.salesforce.com/s/articleView?id=sfdo.ec_verify_applications.htm&release=264.0.0&type=5)**  
    Review a required item for an individual application, set the item's approval status, and manage files and records attached to the item.
- **[Add Documents to an Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_verify_applications.htm&release=264.0.0&type=5)**  
    If an applicant sends you a last-minute letter of recommendation, or another essay that they want to include with their materials, you can add the document to their individual application record.
- **[Add Examination Records to an Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_verify_applications.htm&release=264.0.0&type=5)**  
    If you get test results from an applicant, you can add them to the individual application record.

## Get Oriented with the Verification Page

The verification page neatly organizes application materials for your review.

![Image showing the individual application record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/application_verification_page.png)

- See the status of the application review process (1).
- See the overall progress in the navigation region. Each item shows a status icon. Click a requirement to jump to it in the main viewer (2).
- Set the approval status of an item (3).
- Edit the approval status of an item (4).
- See the number of records that still need verification (5).

## Accept, Reject, or Update a Requirement

Review a required item for an individual application, set the item's approval status, and manage files and records attached to the item.

1. Click a requirement in the navigation region to verify the data and documents that the applicant has provided. Items for you to verify have the label Ready for Processing along with action buttons to mark their approval status.
2. Mark the approval status for documents or data in the individual application record. To open a document in a preview window, click the name of a checklist item. Some details, such as test scores, don't open in a separate preview window. You verify the information in the application record.
3. To edit a record, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png) and select **Edit**. Make and save your changes.
4. After you review the item, click **Waive**, **Reject**, or **Approve**. Clicking Approve or Reject updates the status field for the document's Document Checklist Item record, which stores the attachment. To change the status, click **Edit Status**, select a new status, and save your changes.
5. To change the status of a requirement, click **Edit Status**, select a new status, and save your changes.
6. To delete a file or record from an application:
    
    1. Next to the item, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png) and select **Delete**.
    2. Click **Delete**.

## Add Documents to an Application

If an applicant sends you a last-minute letter of recommendation, or another essay that they want to include with their materials, you can add the document to their individual application record.

1. From the app, open an individual application record.
2. Click **Files** and then click **New**.
3. Enter all relevant information about the new item.
4. Click **Upload Files**, select the file that you want to upload, and then click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Closing the window without deleting the uploaded file removes the file from the individual application record, but not from Salesforce.
5. Save your changes.

View the new document on the application review page and the list of Document Checklist Items.

## Add Examination Records to an Application

If you get test results from an applicant, you can add them to the individual application record.

1. From the Recruitment & Admissions app, open an individual application record.
2. Click **Test Results** and then click **New**.
3. Enter the relevant information for the test result and save your changes.
4. To add subject-specific scores to a test record, click **New Score** on the record, enter the relevant information, and save your changes.