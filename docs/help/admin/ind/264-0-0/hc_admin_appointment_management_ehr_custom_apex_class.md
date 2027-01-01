---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7ded43f95a1d55320f7f01b07cc80268cda68285d5d7fdf5554a9b53f17353
title: Learn About Custom Apex Classes for External Scheduling Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_ehr_custom_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_ehr_custom_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e7914a4625972211334c386792e9af1453264b5c82262c61cac8364f1b34b34
description: Health Cloud provides a default Apex class for connecting with middleware. If your EHR system is a single source system or uses middleware that requires extra configuration to integrate with Salesforce, create a custom Apex class.
products:
  - Health
release: "264"
---
# Learn About Custom Apex Classes for External Scheduling Systems

Health Cloud provides a default Apex class for connecting with middleware. If your EHR system is a single source system or uses middleware that requires extra configuration to integrate with Salesforce, create a custom Apex class.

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

A custom Apex class is required if:

- Your external scheduling system requires more parameters in requests than the default Apex class includes.
- You connect to a single source system and want to use a custom Apex class to perform data transformations that are otherwise performed by middleware.
- You want to perform operations on responses from your external scheduling system.

Consider using MuleSoft to integrate Health Cloud data and your external scheduling system. For details, contact your account executive.

#### See Also

- [Define Apex Classes](https://help.salesforce.com/s/articleView?id=platform.code_define_package.htm&type=5&language=en_US)
- [_Health Cloud Developer Guide_: AppointmentBookingInterop Interface](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/apex_interface_healthcloudext_AppointmentBookingInterop.htm)