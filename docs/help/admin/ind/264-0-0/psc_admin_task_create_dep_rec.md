---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b55981ac906973e1737c5cd836e73129d7e4f4602203f3dc1bd08142fbf1770
title: Create Business Regulatory Authorization Type Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_create_dep_rec.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_create_dep_rec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe2000a1b48001886b7ead299b4b7d221d07e6535250366ec042962f4c98999
description: Establish relationships between business regulatory authorization types in Public Sector Solutions.
products:
  - Public Sector
release: "264"
---
# Create Business Regulatory Authorization Type Dependencies

Establish relationships between business regulatory authorization types in Public Sector Solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113233e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113233e60 ">To create business regulatory authorization type dependencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113233e60 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

Many businesses require multiple licenses and permits to operate. Create business regulatory authorization type dependencies to define relationships and dependencies among required licenses and permits. Parent licenses or permits are issued before child licenses or permits.

For example, after a salon receives a business license, then it applies for a fire permit. A salon also needs a sign permit, but the sign permit is independent of the business license and fire permit, and the constituent can apply for it at any time.

To create a business regulatory authorization type dependency:

1. From the App Launcher, find and select **Business Regulatory Authorization Type Dependencies**.
2. Click **New**.
3. Enter the name of the dependency record. Use a colon or other syntax to show the relationship. For example, enter Salon Establishment License: Fire Permit.
4. For Parent Business Regulatory Authorization Type, search for and then select the first required business regulatory authorization type. For example, select **Salon,Salon Establishment License**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)
    
    Tip By default, the fields on the New Business Regulatory Authorization Type Dependency page search for the record name, which is BAT- followed by a 10-digit numeric string, such as `BAT-0000000001`. To see a descriptive business regulatory authorization type name in the search field, create a custom text formula field on the Business Regulatory Authorization Type object. For the formula, enter `BusinessTypeIdentifier.Name & "," & RegAuthTypeIdentifier.Name`. Save the field, and then add it to the object's default search layout list of selected fields.
    
    ![The Parent Business Regulatory Authorization Type field with Salon,Salon Establishment License selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_bratd_parent.png)
5. For Dependent Business Regulatory Authorization Type, select the second business regulatory authorization type to apply for. For example, select **Salon,Fire Permit**.
6. Save your changes, or save them and create another business regulatory authorization type dependency.

#### See Also

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Customize Search Layouts](https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&type=5&language=en_US)