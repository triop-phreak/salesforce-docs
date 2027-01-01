---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d410990468d77954ebe19a3e4774ee18b1b082985cac3e181f06f2ad3e17878c
title: Configure Optional Self-Scheduling Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_optional_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_optional_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f252e03665ca315d9987a3dfd4655f9822919d7544a6fe0aee9e56ef96d720
description: Customize self-service appointment flows and manage cases related to self-service appointments. Add support for Google maps data and add provider portal scheduling.
products:
  - Health
release: "264"
---
# Configure Optional Self-Scheduling Features

Customize self-service appointment flows and manage cases related to self-service appointments. Add support for Google maps data and add provider portal scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Configure the Self-Service Appointment Flow](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_flow_config.htm&release=264.0.0&type=5)**  
    Customize the self-service appointment management flows by editing the steps of the Intelligent Appointment Management Omniscripts used for self-scheduling appointments, viewing and canceling appointments, and verifying benefits.
- **[Add Support for Google Map Data](https://help.salesforce.com/s/articleView?id=ind.add_support_for_google_maps.htm&release=264.0.0&type=5)**  
    By default, the Self-Scheduling Omniscript for self-service appointment management accepts only ZIP codes for location data. In Omnistudio, you can customize the Omniscript to add support for Google Map data.
- **[Manage Cases Related to Self-Service Appointments](https://help.salesforce.com/s/articleView?id=ind.appointment_self_service_assign.htm&release=264.0.0&type=5)**  
    To efficiently resolve scheduling issues, you can create queues for cases related to self-service appointments. Set up rules that automatically route cases to the correct queue.
- **[Create a Provider Portal Page on Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_iam_add_fields_to_the_service_service_iam_component.htm&release=264.0.0&type=5)**  
    Give providers the ability to log in to your Experience Cloud site and schedule appointments. Add the Healthcare Appointment Scheduler component to a provider portal page, and add fields such as provider language and gender.