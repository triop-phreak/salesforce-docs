---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0837a89bd47915dba2f12928081f542c3889a21a7fb9118977a311babe34722
title: Add Real-Time Location to Your Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_add_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_add_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61af973eec4dde3a2767013f6bcd09fef986b4930715784c8f4dcd6b1781f073
description: To enable Appointment Assistant Real-Time Location, add it to your Experience Builder site.
products:
  - Field Service
release: "264"
---
# Add Real-Time Location to Your Experience Builder Site

To enable Appointment Assistant Real-Time Location, add it to your Experience Builder site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138099e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138099e75 ">To add components to sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138099e75 ">Create and Set Up Experience Sites AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. In the row for your site, click **Builder**.
3. From Experience Builder, click **Components** ![The lightning bolt icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_4_components_button.png).
4. From Custom Components, locate the Real-Time Location component.
5. Drag the component onto the site.
    
    ![The Appointment Assistant component is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_6_lwc_3.png)
    
    If you can’t see the map in the Appointment Assistant component, add the https://maps.a.forceusercontent.com URL to your trusted URLs with a CSP context of All. Select the connect-src (scripts), frame-src (iframe content), and img-src (images) CSP directives. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note For the LWR Experience Cloud Site template, the map isn’t fully supported.

- **[Manage What Customers See About Field Service Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_control_what_customers_see.htm&release=264.0.0&type=5)**  
    You can control how much information is shared about your mobile workers and their location.
- **[Add Custom Icons to the Real-Time Location Component](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_rtl_custom_icons.htm&release=264.0.0&type=5)**  
    Add your own icons to mark the team member’s and the customer’s locations on the map.
- **[Set Up Masked Phone Calls for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_rtl_masked.htm&release=264.0.0&type=5)**  
    Using masked phone calls requires setting up Salesforce Voice with Amazon Connect.
- **[Let Customers Reschedule and Cancel Appointments in the Real-Time Location Component](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_rtl_cancel_and_reschedule.htm&release=264.0.0&type=5)**  
    Let your customers reschedule and cancel appointments even if the mobile worker is on the way to the appointment.