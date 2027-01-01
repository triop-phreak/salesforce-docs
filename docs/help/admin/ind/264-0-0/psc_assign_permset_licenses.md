---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d6cb6bc14ef352b8ac97188d4c69acec3407f16bf210743066b2efab3ece34
title: View and Assign Permission Set Licenses in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_assign_permset_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_assign_permset_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1228c0aadb10dc2bc254718ae04a74c26ad900b432f0e2bed9031ed9d30d9059
description: Understand permission set licenses in Public Sector and how to assign them to users.
products:
  - Public Sector
release: "264"
---
# View and Assign Permission Set Licenses in Public Sector

Understand permission set licenses in Public Sector and how to assign them to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32535e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32535e61 ">To view permission set licenses:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32535e61 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32535e61 ">To assign permission set licenses:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32535e61 ">Manage Users</td>

        </tr>
      </tbody>
    </table>

Permission set licenses extend the functionality of a Salesforce user license and provide access to features and tools. Some permission set licenses are associated with a permission set, and when you assign the permission set to a user, you automatically assign the permission set license. Other permission set licenses are assigned directly to a user. Users need both the appropriate permission sets and permission set licenses to work in Public Sector.

The Salesforce platform, which underlies Public Sector, provides many base permission set licenses. Public Sector provides additional permission set licenses. The licenses that are available in your org depend on the product solution and add-ons that you purchase. For example, if you purchase Public Sector Foundation Advanced, which is based on Service Cloud, you’ll have all of the standard Service Cloud permission set licenses as well as the permission set licenses provided by Public Sector.

For a list of all Public Sector permission set licenses, see [Public Sector Solutions Products: User, Feature, and Permission Set Licenses](http://sfdc.co/bp0UUU).

To see and assign permission set licenses in your org:

1. From Setup, in the Quick Find box, search for and then select **Company Information**.
2. Select the **Permission Set Licenses** related list and, if desired, click **Go to list** to see the complete list.
    
    ![The Permission Set Licenses related list on the Company Information page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_psl_list.png)
3. Click any license name to see its details and assign it to users.
    
    ![The detail page for the Care Plans permission set license](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_psl_details.png)

#### See Also

- [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.")
- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5&language=en_US)