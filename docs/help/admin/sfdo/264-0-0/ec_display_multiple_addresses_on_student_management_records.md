---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 779f851c092d27291d9a8aff97bc2d8dc77411018fbaa72ee906b2229fcdad8e
title: Customize Person Account Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_display_multiple_addresses_on_student_management_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_display_multiple_addresses_on_student_management_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36eda2c83652caf91b190ee92d2f26048d53c869c1dc2b70f74f2148be8a95ca
description: Add Contact Point Addresses, Contact Point Phones, and Contact Point Emails to the Person Account page layout. Add a dynamic related list to the Student Management Account Record Page layout to display the emergency contacts associated with person accounts.
products:
  - Education
release: "264"
---
# Customize Person Account Page Layouts

Add Contact Point Addresses, Contact Point Phones, and Contact Point Emails to the Person Account page layout. Add a dynamic related list to the Student Management Account Record Page layout to display the emergency contacts associated with person accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35350e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35350e74 ">To add related lists to student records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35350e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. In the object management settings for Person Account, add these related lists to the Person Account page layout.
    - Contact Point Addresses
    - Contact Point Phones
    - Contact Point Emails
2. In Setup, in the Quick Find box, find and select **Lightning App Builder**.
3. Next to your Student Management Account Record Page layout, click **Edit**.
4. Drag the **Dynamic Related List - Single** component to the layout.
5. Select **Contact Contact Relationship** as the related list.
6. Enter a label for Related List Label.
    
    For example, Emergency Contacts.
7. Save your changes.

See Also:

- [User Interface Elements for the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd_elements.htm&type=5&language=en_US)