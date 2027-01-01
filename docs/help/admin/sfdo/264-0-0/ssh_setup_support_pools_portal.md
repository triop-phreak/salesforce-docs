---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33dcf97be64acba59cd7c343600809780fb6a1bf47382b819b559494972763fb
title: Set Up Support Pools for Your Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_support_pools_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_support_pools_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ec2ea881acbd26b27daad9bd4ca22d976f2e9d04e66dc49f907c6f08cb694fd
description: Give students a way to schedule appointments with Support Pools from a record detail page in the portal.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Support Pools for Your Portal

Give students a way to schedule appointments with Support Pools from a record detail page in the portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Create a Custom Support Pool Record Layout for Students](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_support_pools_portal.htm&release=264.0.0&type=5)**  
    Create a custom Support Pool page layout for students that includes the Schedule an Appointment button and excludes the administrative actions that students shouldn't have access to. Assign it to the student profile you're using.
- **[Configure Scheduling with Support Pools in the Portal](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_support_pools_portal.htm&release=264.0.0&type=5)**  
    Make the Support Pool page layout available in your student portal.

## Create a Custom Support Pool Record Layout for Students

Create a custom Support Pool page layout for students that includes the Schedule an Appointment button and excludes the administrative actions that students shouldn't have access to. Assign it to the student profile you're using.

Student Success Hub provides higher ed orgs with a Support Pool record layout for this purpose. Called Support Pool Layout - Student, it's assigned to the two student profiles that are also installed with the org. Here's how to create the layout if you need to.

1. From Setup, in Object Manager, click **Support Pool**.
2. On the Page Layouts page, click **Support Pool Layout**, the Support Pool page layout for your support staff.
3. In the palette, click **Mobile & Lightning Actions**.
4. Drag **Schedule an Appointment** to the Salesforce Mobile and Lightning Experience Actions section in the layout.
5. Drag all other buttons from this section (Edit, Sharing, and Delete) back to the palette, leaving only Schedule an Appointment.
6. From the Save menu, select **Save As**.
7. Give the layout a name, such as Support Pool Layout - Student.
8. Save the layout.
    
    Now, assign the new layout to the student profile. (The layout included with Student Success Hub is assigned to the student profiles it installs.)
9. On the Page Layouts page for the Support Pool object, click **Page Layout Assignment** , then click **Edit Assignment**.
10. Click the student profile you're using and then click the Page Layout to Use menu and select **Support Pool Layout - Student**.
11. Save your changes.

## Configure Scheduling with Support Pools in the Portal

Make the Support Pool page layout available in your student portal.

We'll show how to do it using a standard object component on a standard page, but you can provide access to the page in other ways, such as through the navigation menu or a custom page.

1. In Experience Builder for your site, from the Pages menu, click **New Page** at the bottom of the menu.
2. Select **Object Pages** and then select the Support Pool object.
3. Click **Create**, and then click **Create** again on the confirmation page.
    
    The Support Pool Detail, Support Pool List, and Support Pool Related List pages now appear in the Pages menu.
    
    Now, give students a way to navigate to Support Pool records. For example, add the Record List component to the Home page.
4. In Experience Builder, from the Pages menu, select the Home page (or other page of your choosing).
5. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_portal_builder_component_icon.png) in the sidebar, then scroll to the Record List component and drag it to the editable content region of the page.
6. In the component's Properties pane, for Object Name, select **Support Pool**.
7. Edit the Number of Records and Layout options as needed.
8. Preview the page on both large and small devices, and when you're ready, publish your changes.

If a student runs into issues when rescheduling an appointment with a specific support pool member, do one of the following options:

- Assign the support pool member to the student's case record.
- Instruct the student to cancel the appointment and schedule a new one.