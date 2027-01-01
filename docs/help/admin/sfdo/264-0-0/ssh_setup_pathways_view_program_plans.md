---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d7ce3b9f02deb49fece99a8da819f2f0c098dadb19034e5cebb86f238e817fb
title: Set Up Pathways to View Program Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_pathways_view_program_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_view_program_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be946dfdf573d6843a769b8bd0519477c9c413cdc66b9ed874c78a7ca9d9dd61
description: Complete these tasks to give support staff and students the ability to view Program Plans and Program Enrollments in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Pathways to View Program Plans

Complete these tasks to give support staff and students the ability to view Program Plans and Program Enrollments in Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Give Support Staff Access to Program Plans in the App](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_view_program_plans.htm&release=264.0.0&type=5)**  
    Configure the Student Success Hub app to give your support staff access to a student's Program Enrollment and all the available Program Plans.
- **[Give Students Access to Program Plans in the Portal](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_view_program_plans.htm&release=264.0.0&type=5)**  
    To set up Pathways in your student portal, create a page for Program Enrollments and Program Plans.
- **[Personal Program Plan Limitations](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_view_program_plans.htm&release=264.0.0&type=5)**  
    Understand the limitations of personal program plans.

## Give Support Staff Access to Program Plans in the App

Configure the Student Success Hub app to give your support staff access to a student's Program Enrollment and all the available Program Plans.

### Add a Program Plans Related List to the Student Record Case

To let support staff quickly access a student's Program Enrollments, add a Program Plans related list to the Student Record Case.

1. From any Student Record Case, click the gear icon and click **Edit Page**.
2. Select the Tabs component and add a new tab with a custom tab label called Programs.
3. Select the Program tab and drag the Related List - Single component to the tab.
4. Configure the Related List - Single properties as follows:
    
    - Parent Record: Contact Name
    - Related List: Program Enrollments
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
        
        Note If you don't see this option in the dropdown, edit your Contact page layout in Setup and add the Program Enrollments related list.
5. Save your changes.
6. From the Object Manager in Setup, open your Contact page layout. This page might be the EDA Contact Layout or your custom page layout.
7. Click **Related Lists** in the palette and then click the wrench icon next to the Program Enrollments related list.
8. Add the **Program Plan** field to the Selected Fields and move it up to the top of the list.
9. Click **OK**, then click **Save**.

### Add Program Plans to the Student Success Hub App

To let support staff view all the available Program Plans, add the Program Plans item to the navigation menu.

1. Verify that your support staff profile has access to the Program Plan tab.
2. Add the Program Plans item to the Student Success Hub app. For detailed steps see, [Set Up Student Success Hub App Basics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_app_basics.htm&release=264.0.0&type=5 "Complete these tasks for basic configuration of your Student Success Hub app.").

### Update the Program Plan Record Page

Edit the Program Plan page to add two Pathways components.

1. From the Program Plan record page, click the gear icon and click **Edit Page**.
2. Remove the Highlights Panel and replace it with the SSH Program Plan Highlights component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note You can't customize the fields the Program Plan Highlights component displays.
3. Select the Tabs component and add a new tab with a custom tab label called Requirement Summary.
4. Select the Requirement Summary tab and drag the SSH Program Plan Summary component to the tab.
5. Save your changes.

## Give Students Access to Program Plans in the Portal

To set up Pathways in your student portal, create a page for Program Enrollments and Program Plans.

1. Set up the Program Plans page.
    
    1. In the Experience Builder, from the Pages menu, click **New Page**.
    2. Select **Object Pages**.
    3. Select **Program Plan** and click **Create**.
    4. In the Pages menu, select **Program Plan Detail**.
    5. If there are components already on the page, delete them.
    6. Drag the SSH Program Plan Highlights component into the Content Header section.
    7. Drag the SSH Program Plan Summary component into the Body section.
2. Add Program Enrollments and Program Plans to the navigation menu.
    
    1. In Experience Builder, select the Navigation Menu component and in the property editor, click **Edit Default Navigation**.
    2. Click **Add Menu Item**.
        
        - For Name, enter a label, such as My Programs.
        - For Type, select **Salesforce Object**.
        - For Object Type, select **Program Enrollment**.
        - For Default, select **All**.
    3. Click **Add Menu Item**.
        
        - For Name, enter a label, such as All Programs.
        - For Type, select **Salesforce Object**.
        - For Object Type, select **Program Plan**.
        - For Default, select **All**.
    4. Click **Save Menu**.
3. Preview and publish your changes.
    
    1. Click **Preview** to check out your changes before you publish.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
        
        Tip Log in to the portal as a student who has a Program Enrollment. From their Program Enrollment page, you can open the Program Plan page. Verify that your field level security is configured correctly for both pages.
    2. To save your changes, click **Publish**. On the confirmation screen, click **Publish** again.

## Personal Program Plan Limitations

Understand the limitations of personal program plans.

Keep this limitation in mind when you use personal program plans.

- Cloned personal program plans can't include placeholder courses.