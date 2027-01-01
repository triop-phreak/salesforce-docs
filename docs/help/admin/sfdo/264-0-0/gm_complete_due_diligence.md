---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361f002280c6a02f5b1ceb145c1d66e142b5f6b8874bf4923ab5e58a676b68b4
title: Complete Due Diligence for a Grantseeker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_complete_due_diligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_complete_due_diligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 362aa1c3b6c380f66d92e3b4da8333baf854ad755230b9dbf6abeec81fec8d4f
description: Track due diligence requirements on a grantseeker’s Account using Action Plans. Create an Action Plan from an Action Plan Template that contains Tasks, Document Checklist Items, or a combination of both related to gathering this information.
products:
  - Nonprofit
release: "264"
---
# Complete Due Diligence for a Grantseeker

Track due diligence requirements on a grantseeker’s Account using Action Plans. Create an Action Plan from an Action Plan Template that contains Tasks, Document Checklist Items, or a combination of both related to gathering this information. 

- _Tasks_ are actionable steps that need to be taken to determine if a grantseeker is eligible for funding. For example, a Task to verify a grantseeker’s tax-exempt status.
- _Document Checklist Items_ collect and store documentation about a grantseeker. For example, a Document Checklist Item for a grantseeker’s previous two years of finances.

Additionally, you can create a _Verification Check_ on a Document Checklist Item. Verification Checks are a unique action specific to due diligence that allows you to upload and track the status of several files for a Document Checklist Item. For example, an Action Plan for due diligence has a Document Checklist Item requesting two years of financial records from a grantseeker. When a grantmaker receives the documentation, they can create a Verification Check on the Document Checklist Item, upload the files, and change the status to Accepted.

- **[Create an Action Plan](https://help.salesforce.com/s/articleView?id=sfdo.gm_complete_due_diligence.htm&release=264.0.0&type=5)**  
    Create an Action Plan from Action Plan Templates that your org has published. For example, let's create an Action Plan from the US: Due Diligence Action Plan Template will help track due diligence requirements.
- **[Create a Verification Check](https://help.salesforce.com/s/articleView?id=sfdo.gm_complete_due_diligence.htm&release=264.0.0&type=5)**  
    If your admin added a Document Checklist Item to an Action Plan Template, you can use a Verification Check to track the documentation you’ve received as well as the status of the documentation. For example, if there is a Document Checklist Item requesting two years of financial records from a grantseeker, you can add both files by creating a Verification Check.
- **[Edit a Verification Check](https://help.salesforce.com/s/articleView?id=sfdo.gm_complete_due_diligence.htm&release=264.0.0&type=5)**  
    A Verification Check can be edited. For example, you can create a Verification Check for an organization's Form 990 and put it in a Pending status until you receive the documentation. Once received, you can edit the Verification Check then change the Status and upload the file.
- **[Find an Organization's Tax Status](https://help.salesforce.com/s/articleView?id=sfdo.gm_complete_due_diligence.htm&release=264.0.0&type=5)**  
    If an admin configured the option to search for an organization’s tax status, you’ll see the option to Check Tax Status on a Verification Item. Use this to find if a grantseeking organization based in the United States is eligible for funding and store it on their Account record.

## Create an Action Plan

Create an Action Plan from Action Plan Templates that your org has published. For example, let's create an Action Plan from the US: Due Diligence Action Plan Template will help track due diligence requirements.

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/app_launcher_grey.png)), find and select **Grants Management**.
2. Navigate to an Account.
3. Click **Action Plans**.
4. Click **New Plan**.
    
    ![Action Plans tab on the Account record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/actionplans1.png)
5. Enter a Name. For example, Takagawa Institute: Due Diligence.
6. From Action Plan Template, search and select the Action Plan. For example, **US Due Diligence**.
7. To skip weekends and company-designated holidays, select **Skip Nonwork Days For Tasks**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)
    
    Note See [Set Up Nonwork Days](https://help.salesforce.com/articleview?id=ind.fsc_action_plans_admin_set_up_non_work_days.htm&type=5) in Salesforce Help to set working days and holidays.
8. Enter a Start Date.
9. Target Record is auto-filled to the current Account.
10. Select a Status.
11. Click **Next**, then click **Save**.

If the Action Plan Template creator selected **Let users add items to action plans**, you can add additional Tasks and Document Checklist Items to this Action Plan.

![Example of an Action Plan with Tasks and Document Checklist Items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/actionplans2.png)

## Create a Verification Check

If your admin added a Document Checklist Item to an Action Plan Template, you can use a Verification Check to track the documentation you’ve received as well as the status of the documentation. For example, if there is a Document Checklist Item requesting two years of financial records from a grantseeker, you can add both files by creating a Verification Check.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note Verification Checks are only available on Document Checklist Items.

Let's say you received a grantseeker's Form 990. You can now create a Verification Check on the Form 990 Document Checklist Item, upload the file, and change the status to Accepted.

1. Navigate back to the Account.
2. Click **Verification Items**.
    
    ![The Verification Items tab on an Account record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/verificationcheck1.png)
3. Click (![Show more actions button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/show_more_actions_icon.png)), then select **Create Verification Check**.
    
    ![Create Verification Check.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/verificationcheck2.png)
4. Enter a Verification Check Name. For example, Form 990: 2019.
5. The Status defaults to New, but you can select another Status. For example, **Accepted**.
6. Enter the Date Verified.
7. Optionally, add Comments.
8. Upload the file by clicking Upload Files and selecting the file, or by dropping the file into Files.
9. Click **Done** when the file is uploaded successfully.
10. Click **Save**.

![Example of Verification Checks applied to the Verification Items tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/verificationcheck3.png)

## Edit a Verification Check

A Verification Check can be edited. For example, you can create a Verification Check for an organization's Form 990 and put it in a Pending status until you receive the documentation. Once received, you can edit the Verification Check then change the Status and upload the file.

1. Navigate to an Account that has an existing Verification Check.
2. Click **Verification Items**.
3. From a Verification Item, click (![Show more actions button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/show_more_actions_icon.png)), then click **Edit a Verification Check**.
    
    ![Edit a Verification Check.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/editverificationcheck1.png)
4. Make updates to the Verification Check. For example, change the Status to Accepted, add a Date Verified, and upload the file.
5. Click **Save**.
    
    ![Example of completed Verification Checks.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/editverificationcheck2.png)

## Find an Organization's Tax Status

If an admin configured the option to search for an organization’s tax status, you’ll see the option to Check Tax Status on a Verification Item. Use this to find if a grantseeking organization based in the United States is eligible for funding and store it on their Account record.

![Information from the selected tax result autopopulates on a Verification Check record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/gm_checktaxstatus3.png)

1. Navigate to an Account.
2. Click **Verification Items**.
3. From a Verification Item, click (![Show more actions button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/show_more_actions_icon.png)), then click **Check Tax Status**.
    
    ![Select Check Tax Status from a Verification Item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/gm_checktaxstatus.png)
4. Enter an EIN for the organization, then click **Search**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)
    
    Note If an EIN is specified in the Tax ID field on an Account, it automatically shows up here.
5. A result shows if a valid EIN is entered. Select it, and click **Continue**.
    
    ![An example of an organization's tax status search results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/gm_checktaxstatus2.png)
6. Now, you can create the Verification Check.
    
    1. Enter a Verification Check Name.
    2. Select a Status. The default is New.
    3. Enter a Date Verified.
    4. Add Comments if needed.
    5. Upload Files if needed.
    6. Click **Save**.