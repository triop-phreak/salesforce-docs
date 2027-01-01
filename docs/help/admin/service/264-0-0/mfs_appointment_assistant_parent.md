---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb932ef3154d1086c4031a7f163b45f87e691b38c63d4218a3d9920a57370290
title: Set Up Field Service Appointment Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9c4262b9055a8929a46c365e02d903518574b6e9030024539c234dfed018b81
description: Appointment Assistant helps you keep track of your customers’ service experience from the moment they contact you to the moment your mobile worker arrives.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Appointment Assistant

Appointment Assistant helps you keep track of your customers’ service experience from the moment they contact you to the moment your mobile worker arrives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

Watch the video to see how Appointment Assistant keeps track of your customers’ service experience.

Watch the video to see how to modify the Appointment Assistant labels to better suit your company’s culture.

## What Is Ethical Use?

Salesforce’s Office of Ethical and Humane Use ensures that our technology is used to help, not harm, society and uphold the basic human rights of every human being. Its advisory council, composed of executive employees, academics, ethicists, industry experts, and society leaders, created a framework of Guiding Principles to guide processes for the ethical and humane use of Salesforce technology.

These are the principles.

- Human Rights: We work to ensure the direct us of our technologies uphold equal and inalienable protections.
- Privacy: We push the frontier of privacy best practice in our product design to enable customers to protect individuals’ data.
- Safety: We aim to protect humans from direct harm from the use of our technology.
- Honesty: We oppose the use of our technology to knowingly spread disinformation or conspiracy theories.
- Inclusion: We create opportunity through equal access to technology.

Salesforce Appointment Assistant was created with these guiding principles in mind. You can be sure safety considerations for your mobile workers and your customers, along with privacy and data protections and accessible access, are built into the product.

## How Data Is Collected and Used

To learn how Salesforce protects and safely stores data that is gathered from the Field Service mobile app, see [Field Service Mobile Security](https://help.salesforce.com/articleView?id=mfs_security.htm&language=en_US).

- **[Prepare for Field Service Appointment Assistant](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_before_you_begin.htm&release=264.0.0&type=5)**  
    Before you set up Appointment Assistant, follow these steps.
- **[Assign a Permission Set for Appointment Assistant Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_create_perm_set.htm&release=264.0.0&type=5)**  
    You can use this permission set for the Field Service mobile workers and the Field Service admins. For Appointment Assistant Real-Time Location, each mobile worker needs the Appointment Assistant license to share their location with customers when they’re on their way to the appointment.
- **[Set Up Field Service Appointment Assistant Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_set_up_parent.htm&release=264.0.0&type=5)**  
    Appointment Assistant Real-Time Location integrates live tracking of Field Service mobile workers with Messaging to let customers know their mobile worker is on the way. Admins set appointment expirations to limit tracking of mobile workers and add worker identification like name and photo to provide safety for workers and customers while respecting their privacy.
- **[Set Up Field Service Appointment Assistant Self-Service Scheduling](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_sss_parent.htm&release=264.0.0&type=5)**  
    Let Field Service Appointment Assistant customers book, confirm, reschedule, or cancel their upcoming appointments. For Self-Service Scheduling, you only need one license per org assigned to one user.
- **[Set Up Field Service Appointment Assistant Contactless Signature](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_contactless_signature_parent.htm&release=264.0.0&type=5)**  
    Let your customers use their own device instead of the Field Service mobile worker’s device to digitally sign service reports. Before you start setting up Contactless Signature, make sure that you have a service report template and a digital signature.
- **[Set Up Surveys for Field Service Appointment Assistant](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_surveys.htm&release=264.0.0&type=5)**  
    Send Salesforce Surveys to customers to get their feedback after an appointment. Salesforce Surveys requires a license that isn’t integrated with the Appointment Assistant license. You can also choose to integrate with GetFeedback.
- **[Integrate Pay Now with Field Service Appointment Assistant](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_payments.htm&release=264.0.0&type=5)**  
    Create a flow that easily enables your customers to pay for services through a provided link, eliminating the need to contact customer services.

#### See Also

- [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US)