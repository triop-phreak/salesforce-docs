---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 387e07a4782458f9cd71d7356e042abaa60e8068bbc15f07691666a40857af42
title: View and Assign Permission Sets in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_psc_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7885f698afa084460cd93f7130be951abaa658ccde40f36ec766aaaf50ac3eb6
description: Understand permission sets in Public Sector and how to assign them to users.
products:
  - Public Sector
release: "264"
---
# View and Assign Permission Sets in Public Sector

Understand permission sets in Public Sector and how to assign them to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52551e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52551e61 ">To view permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52551e61 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52551e61 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52551e61 ">Assign Permission Sets</td>

        </tr>
      </tbody>
    </table>

Permission sets give users access to objects and fields, custom metadata, and other app and system settings. Some permission sets include permission set licenses, which extend the functionality of a Salesforce user license and provide access to features and tools. Users need both the appropriate permission sets and permission set licenses to work in Public Sector.

The Salesforce platform, which underlies Public Sector, provides many base permission sets. Public Sector provides additional permission sets. The sets that are available in your org depend on the product solution and add-ons that you purchase. If you have questions about the permission sets in your org, contact your Salesforce account executive.

To see the permission sets in your org, from Setup, in the Quick Find box, search for and then select **Permission Sets**. The included permission set license shows in the right column. Click any permission set label to view the set’s details.

![Public Sector Permission Sets in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/244_psc_perm_sets.png)

To assign a permission set:

1. From Setup, in the Quick Find box, search for and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Select the permission set or sets that you want to assign, and then click **Add**.
5. Save your changes.
    
    When you assign a permission set to a user, they’re automatically assigned the included permission set license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Depending on your licenses, you may have permission sets for Business Rules Engine, Document Generation, or Omnistudio with “Designer” in the label. To assign users run-time or standard-user permissions, clone the Designer permission set and change the Object Permissions to Read on the cloned version. Then, assign the read-only permission set to users. For more information, see [Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=ind.create_a_read_only_permission_set.htm&type=5&language=en_US), [Set Up DocGen Standard User Permission Sets Winter ’23 or Earlier](https://help.salesforce.com/s/articleView?id=ind.doc_gen_Setup_DocGen_Standard_User_Permission_Sets.htm&type=5&language=en_US), and [Setup Omnistudio Standard User Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542.htm&type=5&language=en_US).

#### See Also

- [Clone and Customize Managed Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_Clone_and_Customize_Managed_Permission_Sets.htm&language=en_US)
- [Create a Permission Set Group](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create.htm&type=5&language=en_US)
- [View and Assign Permission Set Licenses in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_assign_permset_licenses.htm&release=264.0.0&type=5 "Understand permission set licenses in Public Sector and how to assign them to users.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [Omnistudio Permission Sets Licenses](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5&language=en_US)