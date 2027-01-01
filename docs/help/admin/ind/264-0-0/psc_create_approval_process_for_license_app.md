---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb97df216667b1971948d094da21904f8cb74ab25c7742433ddb61de865c5481
title: Create an Approval Process for Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_approval_process_for_license_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_approval_process_for_license_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b8aa01b7a3714d79376e0b9147e3ac34d4df1502c6a281578d5adc0a6f28fc
description: Create an approval process to automate the review of licenses, permits, and other applications in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create an Approval Process for Applications

Create an approval process to automate the review of licenses, permits, and other applications in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39833e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39833e60 ">To create approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39833e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39833e60 ">To access the Business License Application and Individual Application objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39833e60 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

For new applications, create an approval process that assigns an application to your reviewer queue. The approval process also includes the steps required to approve or reject the application, and the actions to be taken when an application is approved or rejected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The Omniscript business license application template that Public Sector provides, automatically creates a business license application record when a constituent submits an application on an Experience Cloud site. If you're not using the Omniscript business license application template that comes with Public Sector, build an Omniscript that uses an Omnistudio Data Mapper to create a business license application or an individual application record when the application is submitted. For more information, see [Create and Update Data from Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_and_update_data_from_omniscripts_23157.htm&type=5&language=en_US).

You can create approval processes for any type of application review.

Before you begin:

If your Public Sector org was created before the Spring ’24 release and you’re creating an approval process for any of these objects, add the Approval History related list to the object’s page layout.

- Benefit Assignment
- Business License Application
- Care Plan
- Care Plan Template
- Course Offering
- Goal Assignment
- Individual Application
- Inspection Assessment Indicator
- Omni Assessment Task
- Person Examination
- Preliminary Application Reference
- Public Complaint
- Regulatory Authorization Type Product
- Regulatory Code
- Regulatory Code Violation
- Violation Enforcement Action

Here's how to create a basic approval process for a business license application for a beauty salon. For more information, see [Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Approval, and then select **Approval Processes**.
2. In Manage Approval Processes For, select **Business License Application**.
3. Click **Create New Approval Process**, and then select **Use Jump Start Wizard**.
4. Enter a name for the approval process, and then press Tab to automatically populate the unique API name.
    
    For example, enter Salon Establishment License Approval Process.
5. In Specify Entry Criteria, select **criteria are met**. Then, specify the criteria.
    1. In Field, select **Business License Application: Record Type**.
    2. Select **equals** as the operator.
    3. Select a record type as the value.
        
        For example, select **Salon Establishment License**.
6. In Select Approver, select **Automatically assign to queue**. Then, select your reviewer queue.
7. Save your changes.
8. Click **View Approval Process Detail Page**.
9. Define the approval steps.
    
    For example, add a step for completing an onsite inspection.
    
    1. On the Approval Steps related list, click **New Approval Step**.
    2. Enter a name and then press Tab to automatically populate the unique API name.
        
        For example, enter Inspection.
    3. In Step Number, specify where the step goes in the sequence of steps.
        
        For example, enter 2.
    4. Click **Next**.
    5. Select **All records should enter this step**, and then click **Next**.
    6. In Select Approver, select **Automatically assign to queue**, and then select the queue.
        
        For example, select **Application Reviewers**.
    7. Select **Perform all rejection actions for this step AND all final rejection actions. (Final Rejection)**.
    8. Save your work, and return to the approval process detail page to review what you created.
10. Define the final approval actions.
    
    For example, update the business license application to the Approved status.
    
    1. On the Final Approval Actions related list, click **Add Existing**.
    2. In Choose Action Type, select **Field Update**.
    3. Add **Field Update: Reset Returned Field** to the Selected Actions list.
    4. Save your changes.
    5. On the Final Approval Actions related list, click **Add New**, and then select **Field Update**.
    6. In Name, enter Application Approved, and then press Tab to automatically populate the unique API name.
    7. In Field to Update, select **Application Status**.
    8. In Picklist Options, click **A specific value**, and then select **Approved**.
    9. Save your changes.
11. Define the final rejection actions.
    
    For example, update the business license application record to indicate that it was returned to the applicant.
    
    1. On the Final Rejection Actions related list, click **Add New**, and then select **Field Update**.
    2. In Name, enter Set Returned Field, and then press Tab to automatically populate the unique API name.
    3. In Field to Update, select **Returned to Applicant**.
    4. In Checkbox Options, select **True**.
    5. Save your changes.
        
        The constituent can address the issue that caused the rejection of the application, and reapply. Create an initial submission action to clear the Returned to Applicant field so that the resubmitted application can be reviewed.
12. On the Initial Submission Actions related list, click **Add New**, and then select **Field Update**.
13. In Name, enter Reset Returned Field, and then press Tab to automatically populate the unique API name.
14. In Field to Update, select **Returned to Applicant**.
15. In Checkbox Options, select **False**.
16. Save your changes.
17. Create additional steps to suit your business needs, and then activate the approval process.

#### See Also

- [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&type=5&language=en_US)
- [_Trailhead_: Approval Process for Public Sector](https://trailhead.salesforce.com/content/learn/modules/approval-process-for-public-sector-solutions)