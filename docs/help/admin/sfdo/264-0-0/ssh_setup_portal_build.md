---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a63352bf8743fa7c8fb84eff7fac8f9e73a2431f8e5433bac831d84c68b28e53
title: Build Out Your Student Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_portal_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddfd01559a62cc277abcd7c4ef4878c5a27f399581bdbc4e174d3ab69210eca2
description: Add components to new and existing pages in a Student Success Hub portal, and customize the site for overall usability.
products:
  - Nonprofit
  - Education
release: "264"
---
# Build Out Your Student Portal

Add components to new and existing pages in a Student Success Hub portal, and customize the site for overall usability.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

Every portal is unique, guided by what your students need to be successful. To help you get started, here are a few examples of basic functions that you'll likely want to include in your site. You'll drag ready-to-use Student Success Hub Lightning components onto new or existing pages—such as support staff User profile pages, the Home page, and your own custom pages. We'll walk through how to add and configure components in the Experience Builder workspace, and recommend customizations for enhancing overall usability.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)

Tip

To optimize your student portal for mobile use, remember to confirm that the layout of components and pages works well on both large and small mobile devices. In the Experience Builder header, use the View Mode menu to toggle between device views.

![The View Mode menu in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_view_mode.png)

- **[Add the Support Staff Appointment Settings Component to an Existing Page](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5)**  
    Let's add the SSH Support Staff Appointment Settings component to the support staff User Profile page so students can see appointment availability information for support staff users.
- **[Add the Success Team Component to a New Page](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5)**  
    Let's create a custom page that displays the SSH Success Team component.
- **[Restrict Users' Access to Admin Tools](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5)**  
    We recommend hiding the App Launcher in your student portal to prevent members from accessing administrator tools.
- **[Optimize the Support Staff User Profile Page](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5)**  
    When students go to a support staff member's User Profile, they usually want to check on appointment availability or schedule an appointment with that person. The User Profile's default layout is not ideal for these purposes. It shows unnecessary detail and isn't optimized for mobile viewing. Less is more for our purposes, so consider replacing the User Profile component with the simpler User Profile Detail component.
- **[Create Additional Entry Points to the Scheduling Wizard](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_build.htm&release=264.0.0&type=5)**  
    To allow students to access the Scheduling Wizard from somewhere in the portal besides the Schedule an Appointment button in preconfigured components, add links to the Scheduling Wizard.

## Add the Support Staff Appointment Settings Component to an Existing Page

Let's add the SSH Support Staff Appointment Settings component to the support staff User Profile page so students can see appointment availability information for support staff users.

1. In the site's Workspaces view, click **Builder** to open Experience Builder.
2. Click the Pages menu and select the User Profile page.
3. Click the Components icon (![A white lightning bolt icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_component_icon.png)) in the sidebar, scroll to the SSH Support Staff Appointment Settings component, and drag it to the editable content region of the page.
4. Confirm that the component looks good by checking the page on both large and small devices.
5. Publish your changes.

While you're at it, feel free to add other components, such as the SSH User Profile Schedule Button Component for convenient scheduling from this page, or the SSH Success Plans Component for a quick view of any Success Plans applied to a student.

## Add the Success Team Component to a New Page

Let's create a custom page that displays the SSH Success Team component.

1. In Experience Builder, click the Pages menu and select **New Page** at the bottom of the menu.
2. Select a page type. In our example, a standard page that's based on a blank layout is appropriate for the Success Team component, so click **Standard Page**.
3. Select a layout. Let's keep things simple and click **1 full-width column**.
4. Then click **Next**, give the page a unique name (such as My Team), and specify the static portion of the page's URL.
5. Click **Create**.
6. Click the Components icon (![A white lightning bolt icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_component_icon.png)) in the sidebar, then scroll to the SSH Success Team component and drag it to the editable content region of the page
7. Confirm that the component looks good by checking the page on both large and small devices.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
    
    Tip When the page loads, you might see an error about not being able to show the success team. You can ignore this message throughout most of the setup process; the error is normal and expected. Assuming you're working in Experience Builder as a System Administrator, the error shows because you're previewing the page as a User who doesn't have anyone on their success team. When you've finished configuring your pages and components, preview the site as a student and verify that the error doesn't occur.
8. If you want the navigation menu to show a link to the new page, add the page to the menu after you've published the site but before you activate it.
    
    1. While viewing any page, hover on and click the Navigation Menu header.
    2. In the Navigation Menu component property editor, click **Edit Default Navigation**.
    3. Click **Add Menu Item**.
    4. Specify the fields required to add My Team as a Site Page, and position the item in the order you want.
        
        ![The Navigation Menu window with details for the My Team page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_nav_menu_edit_my_team.png)
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
        
        Tip
        
        To nest a menu item under another menu item, create a top-level menu item with the Menu Label type. Then take the menu item you want displayed as a submenu and drag it to the right under the menu label. For example, nest My Team under Resources.
    5. Click **Save Menu**.
    6. Click the menu icon (![Three horizontal white lines in a gray box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_nav_menu_icon.png)) to expand the navigation menu, and verify that My Team appears.
        
        ![The menu in Experience Builder for a page showing the menu item My Team in a call-out](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_nav_menu_preview_my_team.png)
    7. **Publish** your menu changes.

Now that you have the hang of adding a new page, go ahead and add other custom pages that might be valuable to your students. For example, you might want to add a Scheduling Wizard page where students can schedule an appointment, or a Success Plan page where they can view a list of their assigned Success Plans.

## Restrict Users' Access to Admin Tools

We recommend hiding the App Launcher in your student portal to prevent members from accessing administrator tools.

1. In Experience Builder, hover on the Navigation Menu header that contains the App Launcher icon.
    
    ![The Navigation Menu in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_nav_menu.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note If you don't see the App Launcher or the Navigation Menu on the page, you may be working in a template that predates the introduction of the Navigation Menu.
2. Click the header to display the Navigation Menu component property editor, and then select **Hide App Launcher in header**.

## Optimize the Support Staff User Profile Page

When students go to a support staff member's User Profile, they usually want to check on appointment availability or schedule an appointment with that person. The User Profile's default layout is not ideal for these purposes. It shows unnecessary detail and isn't optimized for mobile viewing. Less is more for our purposes, so consider replacing the User Profile component with the simpler User Profile Detail component.

![The default User Profile page on the left and the simplified User Profile Detail page on the right](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_pages_user_profile_simplified.png)

1. In Experience Builder, from the Pages menu, go to the User Profile page.
2. From the Components menu, drag the **User Profile Detail** component to the editable content region of the page, above the existing User Profile component.
3. Compare the two, and if you share our preference for the more concise Detail version, delete the User Profile component.
4. Publish your changes and view the page as a student to verify.
5. To further optimize the layout of the component, such as to remove or reorder fields, edit the page layout.
    
    1. From Setup, in Object Manager, click **User**.
    2. On the User Profile Page Layouts page, click **New**. (Make sure that you're not on the User Page Layouts page.)
    3. Base the layout on any appropriate layout, such as the default User Profile Layout.
    4. In the page layout editor, remove unnecessary fields and related lists, and rearrange fields as desired. For example, remove Company Name, Manager, and Address, and move up the Phone, Email, and About Me fields.
    5. Save your changes.
    6. Assign the page layout to the student profile you're using.
6. View the page again as a student to verify your changes.

## Create Additional Entry Points to the Scheduling Wizard

To allow students to access the Scheduling Wizard from somewhere in the portal besides the Schedule an Appointment button in preconfigured components, add links to the Scheduling Wizard.

For each page, add the Rich Content Editor component to the desired region on the page, enter a text string (such as Schedule Appointment), format it as a hyperlink, and specify the Scheduling Wizard page URL, such as /scheduling-wizard. Remember to publish the pages that you've updated.