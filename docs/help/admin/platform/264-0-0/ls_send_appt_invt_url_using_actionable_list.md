---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4665a2e8546d30b6c5b9e536888a45caf3d6598cdc7672f56223131701368d70
title: Service Resource Availability Sharing by Using an Actionable List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_send_appt_invt_url_using_actionable_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_send_appt_invt_url_using_actionable_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8375c36a0420874744988ce389f95906025459b3f5eb99beee944af5638ab026
description: Make it easy and convenient for potential customers to book appointments with service resources. Use the actionable list to create an appointment invitation URL with a service resource’s availability and share the invitation URL with the potential customers via email. You can also use the actionable list to track the appointments that were booked by using that appointment invitation URL.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Service Resource Availability Sharing by Using an Actionable List

Make it easy and convenient for potential customers to book appointments with service resources. Use the actionable list to create an appointment invitation URL with a service resource’s availability and share the invitation URL with the potential customers via email. You can also use the actionable list to track the appointments that were booked by using that appointment invitation URL.

To access actionable lists, procure these licenses:

- Industries Sales Excellence Add On
- Analytics Query Service Base Add On
- Data Pipelines Add On
- Data Processing Engine Platform License

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Salesforce Scheduler doesn’t support asset scheduling and multi-resource scheduling for an actionable list.

- **[Enable the Resource Availability Sharing Using Actionable List Setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_rsrc_avl_sharing_using_actionable_list.htm&release=264.0.0&type=5)**  
    To generate and share the availability of a service resource for potential customers using actionable list, enable the Resource Availability Sharing Using Actionable List setting.
- **[Set Email Field-Level Security to Share Availability Using an Actionable List](https://help.salesforce.com/s/articleView?id=platform.ls_update_fls_sending_email_using_actionable_lists.htm&release=264.0.0&type=5)**  
    To invoke the Send Appointment Invitation to Actionable List Members standard flow for sharing availability using an actionable list, configure the field-level security on the Email field on the contact, lead, and person account objects.
- **[Share Service Resource Availability with Actionable List Members](https://help.salesforce.com/s/articleView?id=platform.ls_share_srvc_rsrc_avl_with_actionable_list_mbrs.htm&release=264.0.0&type=5)**  
    Make it easy for potential customers to schedule an appointment by sharing your availability. You can send an email invitation to customers with a URL to your calendar. You can generate an appointment invitation only for your availability and not on the behalf of any other service resource.
- **[Change an Actionable List Member Status and View Appointment Details](https://help.salesforce.com/s/articleView?id=platform.ls_view_status_and_appt_details_for_alms.htm&release=264.0.0&type=5)**  
    After a service resource shares their availability with the actionable list members, Salesforce Scheduler updates their status. If the status isn’t updated automatically, you can update it manually. You can also view the appointments a customer creates using the appointment invitation.

#### See Also

- [Create Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&type=5&language=en_US)
- [Create Actionable Lists From List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&type=5&language=en_US)
- [Salesforce Scheduler Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_provided_flows.htm&release=264.0.0&type=5 "The Salesforce Scheduler standard flow templates walk users or customers through scheduling, modifying, and canceling appointments.")
- [Customize Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_customize_flows.htm&release=264.0.0&type=5 "The flows in Salesforce Scheduler are installed as standard flow templates. You can customize any of the flows to suit your business needs.")
- [Flow Screen Component: Select Actionable List Member Status](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_actionable_list_mbr_status.htm&release=264.0.0&type=5 "With this component, users can select the status for the actionable list members that are updated on the Actionable List screen.")
- [Flow Screen Component: Send Appointment Invitation URL Email](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_send_appointment_invt_url_email.htm&release=264.0.0&type=5 "With this component, users can compose an email with the generated appointment invitation URL and send the email to the selected actionable list members.")