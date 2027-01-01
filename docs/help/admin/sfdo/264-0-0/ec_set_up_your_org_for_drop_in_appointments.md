---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13963de069c3fcef1c0448f505cbf1cdf9da04aa7225a2cc151005427651341f
title: Set Up Your Org for Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_org_for_drop_in_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org_for_drop_in_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a33d3345818b6f82f09e0cd17d5aa4c10e12e7438f36777103cbc00148dd67e5
description: Configure your org to enable drop in appointments, and add the QR Code component to the waitlist record page for the staff.
products:
  - Education
release: "264"
---
# Set Up Your Org for Drop In Appointments

Configure your org to enable drop in appointments, and add the QR Code component to the waitlist record page for the staff.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set up your org and configure apps with Lightning App Builder: | Education Cloud Full Access |

1. Enable drop in appointments.
2. Provide access to the necessary objects.
    
    See [Configure Sharing Settings for Appointments](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_sharing_appt.htm&release=264.0.0&type=5 "Control how staff members and learners access data with sharing settings.").
3. Similarly provide Public Read/Write as the default external access to the waitlist object.
4. Create work types for the drop-in appointment category, and assign it to a service territory.
5. Add the QR Code component to the waitlist record page:
    1. From the App Launcher, find and select **Waitlists**.
    2. Create or select a waitlist.
    3. From Setup, click **Edit Page**.
    4. In Lightning App Builder, drag the QR Code component to your preferred location on the page.
    5. In the component properties, select **Link** as the target URL field.
    6. Apply additional customizations as required, and then save your changes.
6. Add the My Appointment component to your app utility bar.

SEE ALSO:

- [Enable Drop In Appointments](https://help.salesforce.com/s/articleview?id=platform.ls_enable_drop_in_appointments_setting.htm&type=5)
- [Set Up Appointment Data Manually](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_appointment_data.htm&release=264.0.0&type=5 "Understand and manually set up all the required objects in Education Cloud for appointment scheduling.")
- [Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_overview.htm&type=5)
- [Add the My Appointment Component to Your App Utility Bar](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_my_appt_utility.htm&release=264.0.0&type=5 "Education Cloud comes with a preconfigured app that offers a comprehensive view of your users' appointments. If you build your own app, add the My Appointment component to the app's utility bar to provide that view.")