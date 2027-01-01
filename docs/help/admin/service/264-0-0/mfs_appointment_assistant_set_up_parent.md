---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 351085ae4df1189b0885b87c131d5d46170b24fe1fbfed87227e0d339b6c79ff
title: Set Up Field Service Appointment Assistant Real-Time Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_set_up_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_set_up_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a8b1987363283e460c7f1ee77b1ae961e2b128371fcee02eff413a7724915f0
description: Appointment Assistant Real-Time Location integrates live tracking of Field Service mobile workers with Messaging to let customers know their mobile worker is on the way. Admins set appointment expirations to limit tracking of mobile workers and add worker identification like name and photo to provide safety for workers and customers while respecting their privacy.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Appointment Assistant Real-Time Location

Appointment Assistant Real-Time Location integrates live tracking of Field Service mobile workers with Messaging to let customers know their mobile worker is on the way. Admins set appointment expirations to limit tracking of mobile workers and add worker identification like name and photo to provide safety for workers and customers while respecting their privacy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

Watch the video to see how to give customers better insight into their mobile worker’s location while waiting for their appointments.

Appointment Assistant Real-Time Location gives customers temporary, live tracking of Salesforce Field Service mobile workers.

These are some of the benefits.

- Customers get SMS notifications as the mobile worker approaches the job location, giving them time to prepare for the service appointment.
- Mobile workers know customers are expecting them, cutting down on no-shows and ensuring customers are ready for their appointments.
- Companies can deliver more proactive and personalized service to their customers.
- Customers, workers, and companies can trust that Appointment Assistant Real-Time Location follows Salesforce’s [Ethical Use Principles](https://www.salesforce.com/news/stories/how-salesforce-is-building-a-culture-of-responsible-technology-and-why-it-matters/), which guide how we ensure the privacy and safety of both mobile workers and customers.

- **[Configure Geolocation Settings for Appointment Assistant Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_geolocation.htm&release=264.0.0&type=5)**  
    To give customers better insight into their mobile worker’s location while waiting for their appointments, make sure your geolocation settings are set up.
- **[Add Real-Time Location to Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_add_to_site.htm&release=264.0.0&type=5)**  
    To enable Appointment Assistant Real-Time Location, add it to your Experience Builder site.
- **[Give Guest Users Site Access for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_guest_users.htm&release=264.0.0&type=5)**  
    Guest users can view your Experience Builder site without logging in. All guest visitors to a public site share the same guest user record (one per site) and have the same access level.
- **[Configure Field Service Settings for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_fs_settings.htm&release=264.0.0&type=5)**  
    Allow worker tracking and customer messaging in your Field Service settings.
- **[Create Messaging Components for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_messaging_templates.htm&release=264.0.0&type=5)**  
    Create messaging components for Field Service Appointment Assistant that let customers know when their mobile worker is on the way and when the mobile worker is approaching the work site.
- **[Create Flows to Send Messages for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_create_flows.htm&release=264.0.0&type=5)**  
    Streamline your messaging process for Field Service Appointment Assistant by setting up flows that use the messaging components that you created.
- **[Add Real-Time Location to Service Appointments for Back-Office Users](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_add_to_layout.htm&release=264.0.0&type=5)**  
    Display the Appointment Assistant Real-Time Location component in the service appointment layout. This view lets your admins, dispatchers, and call center reps see the same ETA, map view, and mobile worker’s details that your customers can see. The component is displayed as the team member travels to the customer, until arrival.

#### See Also

- [_Trailhead_: Real-Time Location in Appointment Assistant](https://trailhead.salesforce.com/content/learn/modules/real-time-location-appointment-assistant)