---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b910d1f3fc3665b18f13bf12a865de9f2fc56bd5de9c270e956f4fb65e5fb0c2
title: Set Up Your Learner Portal for Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_learner_portal_for_drop_in_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_learner_portal_for_drop_in_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737791e31311995f397d5c24a4015d7ebc26e0ff97a58387152d98234f488120
description: Add a page to your Experience site where learners can select a topic and add themselves to the waitlist for a drop-in appointment.
products:
  - Education
release: "264"
---
# Set Up Your Learner Portal for Drop In Appointments

Add a page to your Experience site where learners can select a topic and add themselves to the waitlist for a drop-in appointment.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set up your learner portal with the OmniScript component: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Create or select a site.
3. Create a page for waitlist check-ins:
    1. Click the Page Properties icon, and select **\+ New Page**.
    2. Select **Standard Page**, and then choose a preferred layout for the page.
    3. Enter a name for the page. For example, Student Waitlist Check-in.
    4. Enter the necessary details, and then click **Create**.
        
        Note the URL for the waitlist page. For example, /waitlistpage.
4. Add and configure the OmniScript component:
    1. Click **Components**, and then drag the OmniScript component to your preferred location on the new page.
    2. In the component properties, select **Scheduler** as the type, and then select **DropInAppointment** as the subtype.
5. Configure the SchedulerDropInAppointment OmniScript to show upcoming appointments:
    1. From the App Launcher, find and select **OmniScripts**.
    2. Select **Scheduler/DropInAppointment**, and then select the latest version.
    3. To clone the OmniScript, click **New Version**.
    4. Select the **SetNavigationStep** element.
    5. Under Properties, click **Edit Properties as JSON**.
    6. Enter the URL of the upcoming appointments tab on your Experience site for AppointmentPageName.
        
        For example:
        
        ```
        "AppointmentPageName": "/s/appointments/ServiceAppointment/Upcoming"
        ```
    7. Click **Close JSON Editor**.
    8. To activate the OmniScript, click **Activate Version**.
6. Apply additional customizations as necessary, then preview and publish the site.

SEE ALSO:

- [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&release=264.0.0&type=5 "Provide a tailored self-service site for a variety of learners with Experience Builder. Brand your portal and add ready-to-use or custom Lightning components, layouts, and themes.")
- [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm&type=5)