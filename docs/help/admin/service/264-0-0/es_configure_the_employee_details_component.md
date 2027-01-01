---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d95525cd05e485d37c99d96c3b72c4fd2bce1caeba336f18557adc6a5110cc5e
title: Configure the Employee Details Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_configure_the_employee_details_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_configure_the_employee_details_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc4c56b27a51c7e6ee69074a23350c47b83014cac334cb3f9cc5e0f3fcc70c27
description: On the Employee Portal site, configure the Employee Details component on the My Profile page to show employee information. You can add more fields from the User, PersonAccount, and Employee2 objects.
products:
  - Service Cloud
release: "264"
---
# Configure the Employee Details Component

On the Employee Portal site, configure the Employee Details component on the My Profile page to show employee information. You can add more fields from the User, PersonAccount, and Employee2 objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62857e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62857e55 ">To access the Employee Details component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62857e55 ">Employee Hub for Community Users</td>

          </tr>
        </tbody>
      </table>

To show these fields on the Employee Details component to employees, set field-level security of the fields to Visible:

- Alternate Email
- Status End Date
- Employee Type
- Employment Type
- Internal Organization Unit

See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Next to the name of your Employee Portal site, click **Builder**.
3. On the Home page, expand **User** in the builder page menu.
4. Click **My Profile**.
5. In the builder canvas, click **Employee Details**.
6. To add more fields from the User, PersonAccount, and Employee2 objects, in the Employee Details window, click **Select**.
7. To show a circular photo of the employee on the My Profile page, select **Show circular photo**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note After you change to a circular photo, your employees sometimes have to reupload the photo.