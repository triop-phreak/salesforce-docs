---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3acbe54df2ef89bdf84466f2822ef6ce4f9292743a62c82f9f935c5e4bceb4cb
title: Assign ARC Experience Cloud Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_experience_cloud_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_experience_cloud_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb61a071a8d23806f25a0370fb2b6cebbf72122d833f28c29f1f4e5fcff8b0e
description: Give your partner users access to ARC Relationship Graph, ARC Highlights Panel, and ARC Record Details Lightning components in Experience Cloud.
products:
  - Manufacturing
release: "264"
---
# Assign ARC Experience Cloud Permissions to Users

Give your partner users access to ARC Relationship Graph, ARC Highlights Panel, and ARC Record Details Lightning components in Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1400e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e65 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e65 ">Manage Profiles and Permission Sets user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e65 ">Assign Permission Sets user permission</td>

          </tr>
        </tbody>
      </table>

In Experience Cloud, ARC components and side panel components are view only, with the exception that users can click a record to navigate to the record page. Actions on cards are not shown.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_note.png)

Note Partner users must have at least read visibility to objects and fields referenced or displayed on a graph to view the corresponding cards and fields on the graph. Check if your product provides a permission set that includes ARC access in Experience Cloud. See [Actionable Relationship Center Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&release=264.0.0&type=5 "Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.").

1. Create a permission set with the ARC Experience Cloud permissions enabled.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click **Clone** next to the Partner Community Login OR Partner Community permission sets provided by your product.
    3. Enter a label for your permission set, such as ARC Experience Cloud for Partner Users.
    4. Clear the API name field and then tab to the next field, so the API name fills in automatically.
    5. (Optional) Change the Description field if desired.
    6. Click **Save**.
    7. In the Permission Sets list, click the name of the permission set you just created to edit it.
    8. Click the **System Permissions** link.
    9. Click **Edit**.
    10. Enable the Access Actionable Relationship Center for partner users permission.
    11. Click **Save**.
2. Assign the permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click the name of the permission set that you created earlier.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the checkbox for each user who will view ARC graphs in Experience Cloud, and then click **Assign**.

#### See Also

- [Financial Services Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_permsetlicense.htm&type=5&language=en_US)
- [Create an Actionable Relationship Center Permission Set for Financial Service Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_arc_permset.htm&type=5&language=en_US)
- [_Salesforce Help_: Licenses Overview](https://help.salesforce.com/articleView?id=users_licenses_overview.htm&language=en_US)