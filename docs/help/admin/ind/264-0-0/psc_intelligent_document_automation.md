---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8f0a14b5980d17ad52ea609f24b1354db3914141d71769bdfd1c3af8c0d646d
title: Use Intelligent Document Automation in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_intelligent_document_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_intelligent_document_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fda9ba986ccb4ce1dc242ae7fbc2e4d89f9a1cd3f70c872bbe1973b1c1bfbce
description: Simplify and centralize document management processes and reduce manual data entry.
products:
  - Public Sector
release: "264"
---
# Use Intelligent Document Automation in Public Sector

Simplify and centralize document management processes and reduce manual data entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76845e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">To customize record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">To create a Document Checklist Item:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">Document Checklist</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">To add Document Checklist Items to an Action Plan Template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">Document Checklist, ActionPlans</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">To work with received documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76845e65 ">Document Checklist</td>

          </tr>
        </tbody>
      </table>

Make your application intake and review process more efficient by accurately extracting and storing data from any paper or handwritten form into a digital record such as a business license application or an individual application. Easily map, review, and approve applications with just a few clicks, and eliminate the need for manual data entry. Use document checklist items to help ensure that constituents submit required supporting documentation for their applications.

To use Intelligent Document Automation, first set up [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&language=en_US).

## Add the Review Component to an Application Record Page

For reviewers to compare the extracted data in a business license application or individual application record with the scanned copy of the handwritten application, add the OCR Review component to the record page.

Here’s how you can add the component to the business license application record page.

1. Create a record page for the Business License Application object, or edit or clone an existing page
    
    See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US&type=5).
2. Drag the OCR Review component onto the page canvas, above the Activity component.
3. Save your changes and activate the page.

## Create a Document Checklist Item

To encourage constituents to submit required supplemental documents, create document checklist items that help them manage file uploads and approvals. Here’s how to create a document checklist item for a business license application.

1. Open the business license application that you want to create a document checklist item for.
2. In the Document Checklist Items related list, click **New**.
3. Enter a name for the checklist item.
4. If you use document types, select the appropriate document type.
5. (Optional) Under File Pertains To, specify the contact or user related to the file.
6. Save your changes.

## Add a Document Checklist Item to an Action Plan Template

Make document processing workflows more consistent by using action plan templates that contain document checklist items. When you add a document checklist item to an action plan template, it’s automatically added to action plans that are created from the template.

1. From the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)), find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name and a description for the template.
4. For Action Plan Type, select **Industries**.
5. For Target Object select **Lead**.
6. Save your changes.
7. On the newly created action plan template, click **New Document Checklist Item** and select a document type, such as Business License Application.
8. If desired, create additional document checklist items.
9. Review your document checklist items, and then publish the template.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important You can’t change an action plan template after it’s published. To make changes, create a new template and remove the published one.

## Use Document Data to Create an Application

Relate pages from received documents to application or other record.

1. From the App Launcher, find and select **Received Documents**.
2. To upload a scanned copy of a handwritten application, click Upload Document and select a file on your computer.
3. Select the document that you uploaded.
4. On the record detail page, click the quick action menu and then select **Transform Document**.
5. In the Transform Document window, select the pages that contain the data you need.
    - Select **All Pages**, or select **Custom** and specify the pages to include.
    - Select the box below a page thumbnail to include it.
6. To rotate a page, below its thumbnail, click ![Rotate icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/232_rotate_icon.png).
7. To attach the document to a record, for Associated Record, select an object and then search for and select a record.
8. Select document checklist items for the document.
9. Save your work.

#### See Also

- [Set Up Document Checklist Items in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_document_tracking_approvals.htm&release=264.0.0&type=5 "Turn on document checklists, assign permissions, customize page layouts, and configure document types to store data extracted from documents submitted by constituents.")
- [Set Up Intelligent Document Automation Users](https://help.salesforce.com/s/articleView?id=ind.admin_document_automation_users.htm&type=5&language=en_US)
- [Work with Action Plans and Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_considerations_for_using.htm&type=5&language=en_US)

## Review the Application

Compare the information captured in a business license application or individual application record to verify the details.

Here’s how you can review a business license application.

1. From the App Launcher, find and select **Business License Applications**.
2. Select an application to review.
3. On the record detail page, under Review Documents, click **Review**.
4. Select the scanned copy of the handwritten application for review, and then click **Next**.
5. Select Business License Application as the object to copy information to, and then click **Next**.
6. Select the business license application record and click **Next**.
    
    The scanned copy of the application and the fields from the business license application are shown side-by-side for review.
7. Check the extracted details in the fields and make necessary corrections.
8. To complete the review, click **Finish**.