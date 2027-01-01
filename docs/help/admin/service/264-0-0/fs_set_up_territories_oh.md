---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c0eebf310d7f9b993e65ebbba3358e9a12b5b29f925df4e9abf4435e08c539f
title: Set Up Service Territories, Operating Hours, and Shifts for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_territories_oh.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_territories_oh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daf10901ac5093bf09f7a4f22c71295cf785ae9f17f8eb8e80f28df9279cbee6
description: Create service territories to track the places where your team performs field service work. Assign regular operating hours to each service territory to indicate when work can be performed. Create shifts to assign resources to ad hoc hours, such as holiday hours or for workers without a set schedule.
products:
  - Field Service
release: "264"
---
# Set Up Service Territories, Operating Hours, and Shifts for Field Service

Create service territories to track the places where your team performs field service work. Assign regular operating hours to each service territory to indicate when work can be performed. Create shifts to assign resources to ad hoc hours, such as holiday hours or for workers without a set schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Create Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_territories.htm&release=264.0.0&type=5)**  
    Organize your field service workforce by creating service territories from Guided Setup or from the Service Territories tab. Tailor these territories to represent geographic regions—such as cities, counties, or neighborhoods—or functional areas such as field sales and field service, depending on your business needs. For utility customers, service territories can include specific business units such as Gas or Electric. The territory location is stored in the address section. If you plan to build out a hierarchy of service territories, create the highest-level territories first.
- **[Create Operating Hours for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_create.htm&release=264.0.0&type=5)**  
    Set operating hours to make sure your field service workforce is available for appointments during their working hours. Define customer availability so that appointments are scheduled when customers can receive service, and establish default Appointment Booking and entitlement-based appointment windows to enhance service delivery. This approach ensures efficient scheduling, aligning workforce and customer availability for improved satisfaction.
- **[Set Up Shifts for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_shifts_setup.htm&release=264.0.0&type=5)**  
    Shifts in Field Service let you define variable working periods for your shift-based workforce, such as contractors or on-call staff. Create shifts for particular dates and times when you need coverage, and assign them to service resources. When the Field Service managed package is installed, scheduling and optimization considers shifts assigned to service resources as availability for assigned work in addition to the service resource’s Operating Hours on their Service Territory or Territory Member record.
- **[Manage Field Service Shifts](https://help.salesforce.com/s/articleView?id=service.fs_manage_shifts.htm&release=264.0.0&type=5)**  
    Shifts are similar to operating hours in that they define when your workforce is available to be assigned service appointments. However, shifts offer more flexibility than operating hours because you can create them for specific time periods on particular dates and times when you need workforce coverage. You can then assign these shifts to service resources. This flexibility allows you to accommodate the varying availability of contractors, retail workers, healthcare workers, or on-call staff for service appointments.

#### See Also

- [Set Up Your Field Service Workforce](https://help.salesforce.com/s/articleView?id=service.fs_set_up_resources.htm&release=264.0.0&type=5 "Create service resources and service crews to represent your mobile workforce.")