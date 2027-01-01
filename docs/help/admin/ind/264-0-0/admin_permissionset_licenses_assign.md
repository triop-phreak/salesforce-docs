---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 963e6d56cb544546312a0263fd738550b68bfaa0dd657d3d15b110f4634d864e
title: View and Assign Health Cloud Permission Sets and Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_permissionset_licenses_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_permissionset_licenses_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3208c13eef5ff2f9fb90459e8479c79a447d9e281a39064cb6110d4352b8e680
description: Permission sets give users access to objects and fields, custom metadata, and other app and system settings. Permission set licenses grant users access to features that aren’t included in their user license. To work in Health Cloud, users need the appropriate permission sets and permission set licenses.
products:
  - Health
release: "264"
---
# View and Assign Health Cloud Permission Sets and Permission Set Licenses

Permission sets give users access to objects and fields, custom metadata, and other app and system settings. Permission set licenses grant users access to features that aren’t included in their user license. To work in Health Cloud, users need the appropriate permission sets and permission set licenses.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27221e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27221e66 ">To assign permission set licenses or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27221e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

You can assign any number of permission set licenses to your users. However, all internal users must have at least the Health Cloud Platform permission set license to use Health Cloud. This license provides base Health Cloud platform capabilities, including the Provider Management data model.

Assign additional permission sets depending on what your users need to do. For example, assign the Contact Center for Health Cloud permission set license to users who require access to the Contact Center in Health Cloud to manage member records.

The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set. From the Permission Sets page, sort the License column to view which permission sets match which permission set licenses.

Some permission set licenses and permission sets directly match each other. For example, the Contact Center for Health Cloud permission set license directly matches the Contact Center for Health Cloud permission set.

However, some permission set licenses match to more than one permission set. For example, the Health Cloud Platform permission set license includes these permission sets:

- Actionable Segmentation for Health Cloud: Grants Health Cloud users access to Actionable Segmentation.
- Assessment Envelope: Grants access to Assessment Envelope objects and features.
- Health Cloud Appointment Management: Grants access to Intelligent Appointment Management functionality for enterprise schedulers.
- Health Cloud Foundation: Grants read access to additional Health Cloud platform capabilities, including the Provider Management data model.
- Health Cloud Member Services: Grants read access to Health Insurance and Utilization Management records.
- Health Cloud Social Determinants: Grants read access to Health Cloud Social Determinants records.
- Health Cloud Utilization Management: Grants read access to the Health Insurance records and create, read, and update access to Utilization Management records.
- Health Cloud Video Calls: Grants access to the Health Cloud video calls feature.

The Health Cloud Foundation permission set is a broad permission set that includes system permissions such as Access Actionable Relationship Center, Access Life Events or Business Milestone Component, Discovery Framework Platform User, and Manage Health Cloud (which allows a user to create, edit, and delete Health Cloud data). Open this permission set and then click View Summary to view more details such as user and object permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Health Cloud for Experience Cloud Site permission set license provides access to Health Cloud objects and features for site users. This license is currently unavailable for Partner Community users.

In Setup, you can assign permission sets and permission set licenses to your users in a few ways. Note that when you assign a permission set to a user, the permission set license is also automatically assigned to the user.

- From the Permission Sets page, you can select a permission set to view its details and assign it to multiple users.
- From the Users page, you can select a user to view his or her details and assign multiple permission set licenses and permission sets to the user.
- From the Company Information page, you can select a permission set license to view its details and assign it to multiple users.

1. View permission set licenses and assign them to multiple users in your org.
    1. From Setup, in the Quick Find box, search for and then select **Company Information**.
    2. Select the **Permission Set Licenses** related list and click **Go to list** to see the complete list.
    3. Click any license name to see its details.
    4. Click **Assign Users**.
    5. Select the users, click **Assign**, and then click **Done**.
2. View permission sets and assign them to multiple users in your org.
    1. From Setup, in the Quick Find box, search for and then select **Permission Sets**. The page shows the permission set license related to the permission set.
    2. Click any permission set label to view the permission set’s details.
    3. Click **View Summary** to view details such as user and object permissions.
    4. Go back to the permission set details page, and click **Manage Assignments**.
    5. Click **Add Assignments**.
    6. Select the users, click **Assign**, and then click **Done**.
3. Assign multiple permission sets and permission set licenses to a single user in your org.
    1. From Setup, in the Quick Find box, search for and then select **Users**.
    2. Click any user name to view his or her details, and then assign permission sets or permission set licenses.
    3. To assign permission sets: Select **Permission Set Assignments**, click **Edit Assignments**, and then move the permission sets you want to assign to the user from the Available Permission Sets list to the Enabled Permission Sets list. Click **Save**.
    4. To assign permission set licenses: Select **Permission Set License Assignments**, click **Edit Assignments**, and then select **Enabled** for the permission set licenses you want to assign to the user. Click **Save**.

To remove a permission set license from a user, remove the assigned permission set that requires the license, then remove the assigned permission set license.

#### See Also

- [_Salesforce Help_: Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Assign Permission Sets for Home Health Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_manage_permission_sets.htm&release=264.0.0&type=5 "Home Health offers standard permission sets that you can assign to your users according to their roles.")
- [_Salesforce Help_: Assign Permission Sets to Contact Center Users](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5 "Provide contact center agents with the permission sets required to use the Contact Center in Health Cloud. Permission set licenses are assigned by default when you assign permission sets to users.")
- [_Salesforce Help_: Assign Licenses and Permissions for Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_licenses_permissions.htm&release=264.0.0&type=5 "To use Provider Network Management, set up the required licenses and permissions.")
- [_Salesforce Help_: Integrated Care Management Permissions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_data_model.htm&release=264.0.0&type=5 "Integrated Care Management uses an FHIR R4 and USCDI-aligned data model to store its data and make it interoperable.")
- [_Salesforce Help_: Assign Permissions to Health Cloud’s Embedded AI Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai_permissions.htm&release=264.0.0&type=5 "Provide users with the permission sets and permission set licenses required to access and use the Embedded AI features in Health Cloud.")