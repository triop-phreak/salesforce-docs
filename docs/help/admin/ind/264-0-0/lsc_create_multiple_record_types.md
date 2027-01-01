---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bb9ca69281704505fe33491b79bcdf08f5b3e8d74749474697b90434a8301da
title: Create Page Layouts and Record Types for People and Organizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_multiple_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_multiple_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6382bbdc9de7fd608abdba4283f1e2b1c2642f04950bf6349e679b8ca36a17f
description: Create page layouts and assign them to different record types to hold data for the different types of organizations and people that your organization interacts with. For example, create separate business account record types with different page layouts for pharmacies, payers, and healthcare provider organizations.
products:
  - Life Sciences
release: "264"
---
# Create Page Layouts and Record Types for People and Organizations

Create page layouts and assign them to different record types to hold data for the different types of organizations and people that your organization interacts with. For example, create separate business account record types with different page layouts for pharmacies, payers, and healthcare provider organizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

You can also differentiate your patient records from your practitioner records by creating a record type for patient accounts and a record type for practitioners.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When you enable person accounts, a person account layout and a person account record type are created automatically. You can rename the page layout and record type and configure them as needed.

1. Create a page layout for a person:
    1. From Setup, go to Object Manager.
    2. In the Quick Find box, enter Person Account, select **Person Account**, and then select **Page Layouts**.
    3. Click **New**.
    4. Select an existing page layout from the dropdown.
    5. Enter a name for the new layout, and then click **Save**. For example, enter Patient.
    6. Configure the layout to show the fields that your organization uses for patients.
    7. Save your work.
    8. Repeat these steps to create more page layouts for people as needed; for example, create a page layout for healthcare providers who are solo practitioners.
2. Create a record type for a person:
    1. From Setup, go to Object Manager.
    2. In the Person Account object, select **Record Types**.
    3. Click **New**.
    4. Select the existing Person Account record type from the dropdown.
    5. Enter a label for the new record type. For example, enter Patient.
    6. Select **Active**.
    7. Select the profiles for which you want to make this record type available, and then make this the default record type for profiles as needed.
    8. Click **Next**.
    9. Select a page layout to assign to all the profiles you selected or assign a different page layout for each profile.
    10. Click **Save**.
    11. Repeat these steps to create more record types as needed; for example, create a record type for healthcare providers who are solo practitioners.
3. Create a page layout for an organization:
    1. From Setup, go to Object Manager.
    2. In the Quick Find box, enter Account, select **Account**, and then select **Page Layouts**.
    3. Click **New**.
    4. Select an existing page layout from the dropdown.
    5. Enter a name for the new layout, and then click **Save**. For example, enter Pharmacy.
    6. Configure the layout to show the fields that your organization uses for pharmacies.
    7. Save your work.
    8. Repeat these steps to create more page layouts for organizations as needed; for example, create page layouts for payer and healthcare provider organizations.
4. Create a record type for an organization:
    1. From Setup, go to Object Manager.
    2. In the Account object, select **Record Types**.
    3. Click **New**.
    4. Select the existing Business record type from the dropdown.
    5. Enter a label for the new record type. For example, enter Pharmacy.
    6. Select **Active**.
    7. Select the profiles for which you want to make this record type available, and then make this the default record type for profiles as needed.
    8. Click **Next**.
    9. Select a page layout to assign to all the profiles you selected or assign a different page layout for each profile.
    10. Click **Save**.
    11. Repeat these steps to create more record types as needed; for example, create record types for payer and healthcare provider organizations.

#### See Also

- [_Salesforce Help:_ Configure Profiles for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_sys_admin_profile.htm&release=264.0.0&type=5 "Your org includes several standard profiles where you can edit a limited number of settings. You can assign these standard Salesforce profiles to your Life Sciences Cloud users. If you need a custom profile to extend visibility and provide access to certain objects, clone a standard profile and edit it to meet your organization’s needs. You can also adjust users’ profiles to determine their access to fields.")
- [_Salesforce Help_: Assign Record Types and Page Layouts in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US)