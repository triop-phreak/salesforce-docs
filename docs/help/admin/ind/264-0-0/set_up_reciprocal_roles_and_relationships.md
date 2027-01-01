---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9c9e5371436996dabd233cfb5a1bbdadc619cd7e094a9e980671ffad5b1194
title: Set Up Reciprocal Roles and Relationships for Intelligent Appointment Management (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_reciprocal_roles_and_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_reciprocal_roles_and_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca5a645473dacb9d4fdc246f8f220c9128d889288f4febddec3f36b48f09c759
description: "Intelligent Appointment Management uses the relationships between a patient and their providers to surface appointments with existing providers at the top of the search results. Health Cloud uses two objects to represent the relationship between a patient and their assigned provider: the Reciprocal Role object and the Contact-Contact Relationship object. The Intelligent Appointment Management Configuration references the Reciprocal Role object."
products:
  - Health
release: "264"
---
# Set Up Reciprocal Roles and Relationships for Intelligent Appointment Management (Managed Package Feature)

Intelligent Appointment Management uses the relationships between a patient and their providers to surface appointments with existing providers at the top of the search results. Health Cloud uses two objects to represent the relationship between a patient and their assigned provider: the Reciprocal Role object and the Contact-Contact Relationship object. The Intelligent Appointment Management Configuration references the Reciprocal Role object.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210525e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210525e66 ">To enable contact to contact relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210525e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Starting in Summer ’24, Intelligent Appointment Management uses objects in the group membership model to map relationships between contacts, households, and business accounts. If you use the Reciprocal Role object and the Contact-Contact Relationship objects, learn about settings and standard objects in the group membership model. See [Group Membership and Households](https://help.salesforce.com/s/articleView?id=ind.group_membership.htm&type=5&language=en_US).

1. Set up custom tabs for Reciprocal Roles and Contact-Contact Relationship objects.
    1. From Setup, in the Quick Find box, enter Tabs, and then select **Tabs**.
    2. Click **New**.
    3. For Object, select **Reciprocal Roles**.
    4. Select a tab style, and then click **Next**.
    5. The tab is visible to all profiles. Leave the setting as is and click **Next**.
    6. Select the custom tabs for which the new custom tab is available.
    7. Save your changes.
    8. Repeat the steps for the Contact-Contact Relationship object.
2. Assign Account and Contact record types for the Reciprocal Role.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the profile used by the admin. For example, System Administrator.
    3. Under Record Type Settings, click **Edit** next to Reciprocal Roles.
    4. Move Account Role and Contact Role from Available Record Types to Selected Record Types.
    5. Save your changes.
3. Create a Reciprocal Role for the patient’s provider.
    1. From the App Launcher, find and select **Reciprocal Roles**.
    2. Click **New**.
    3. Click **Contact Role** and then click **Next**.
    4. Create a role for the patient’s provider. For example, Primary Care Physician.
    5. In Inverse Role, enter Patient.
    6. Save your changes.
4. Associate a patient to their providers using a Contact-Contact Relationship record. Create a Contact-Contact Relation with Contact as the patient record and Related Contact as the practitioner record. Add the Related Role as PCP.
    1. From the App Launcher, find and select **Contact-Contact Relations**.
    2. Click **New**.
    3. For Contact, select the patient record.
    4. For Related Contact, select the practitioner record.
    5. For Related Role, add the Reciprocal Role you created. For example, PCP.
    6. Select **Active**.
    7. Save your changes.