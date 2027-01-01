---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7221358e54e467b761bac6580fd21286812d87b4e49b2ae4aeef0db5f16ce0
title: Set Up Your Company Organizational Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_up_company_organizational_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_company_organizational_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec9821d3fb5ade3d591187341812153bfebee41d32ca879e7eb0a53d4490b595
description: If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. This emissions data can be used to perform carbon accounting for your organization and your subsidiaries.
products:
  - Net Zero
release: "264"
---
# Set Up Your Company Organizational Structure

If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. This emissions data can be used to perform carbon accounting for your organization and your subsidiaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33489e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33489e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33489e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To account for emissions for your company organizational structure, involves these steps.

1. As a Salesforce administrator, configure your permissions and settings:
    1. To use data processing engine, assign yourself the Data Pipelines Base User and Data Processing Engine Psl permission set licenses. See [Assign a Permission Set License to Users](https://help.salesforce.com/articleView?id=netzero_admin_assign_permset_license.htm&language=en_US).
    2. To aggregate emissions using data processing engine definitions, [Enable Data Pipelines](https://help.salesforce.com/articleView?id=netzero_setup_enable_data_pipelines.htm&language=en_US).
    3. To account for emissions for your extended organizational boundaries, enable the Organizational Boundaries setting. See [Enable Net Zero Cloud Features](https://help.salesforce.com/articleView?id=netzero_setup_enable_add_netzero_settings.htm&language=en_US).
        
        For additional details, contact your account executive.
2. To create accounts for your company and for all your subsidiaries and business units, [Create Accounts for the Extended Organization](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_accounts_extended_organization.htm&release=264.0.0&type=5 "If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. Create accounts for your parent company and all your subsidiaries and business units.").
3. To create an internal organizational unit that identifies your parent account, [Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&release=264.0.0&type=5 "To consolidate emissions across your organization, create an internal organizational unit that identifies your parent account.").
4. Define the company hierarchy or structure by setting up account relationships:
    1. To represent a relationship between the parent company and all accounts in the org, [Create a Party-Role Relationship for the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5 "Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.").
    2. To represent the relationship between the parent company and all accounts, [Create an Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account_hierarchy.htm&release=264.0.0&type=5 "Create an account-account relationship to represent a hierarchy between the parent company and all accounts in the org, such as parent-subsidiary, investor-investee, or company-franchisee.").
        
        Emissions are calculated for all companies that are in the parent company hierarchy. If there are accounts for which relationships are not defined, which means they are not part of the company hierarchy, they will not be considered for emissions consolidation.
5. Make sure that the emissions sources are associated with an account. This account represents the company to which the emissions source belongs to. See [Determine the Sources to Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_asset_inventory.htm&release=264.0.0&type=5 "Determine the emissions sources within your organizational boundary that you want to include in your carbon inventory. Then create a Sources record for each emissions source. Emissions sources are buildings, vehicles, or general scope 3, including business travel or procurement records. You can track energy usage for emissions that are defined.").
6. Make sure that you perform carbon accounting for the emissions sources. The energy use and carbon footprint records are associated with the emission sources. The account name associated with the emission sources will be implicitly associated with the energy use and carbon footprint records for the purposes of emissions calculation and consolidation.
7. To represent what portion of emissions are allocated from child company to parent company, [Allocate Emissions to a Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_emissions_from_child_account_to_parent_company.htm&release=264.0.0&type=5 "As the parent company, you can allocate a portion of a partner’s or subsidiary’s emissions to your company. For example, if your company X has a subsidiary A and an external partner B, you can input percentage allocation that can be allocated from A to X and from B to X.").
8. To aggregate emissions inventory for the parent company or the related companies, recalculate the emissions inventory.
    
    In a two-level organizational heirarchy, when you recalculate the emissions inventory for the parent company, the energy use, procurement data, and the carbon footprints associated with the parent company inventory are aggregated and rolled up. The carbon footprints are automatically associated with the account that is specified on the emission source, that is present on the footprint.
    
    In a multilevel organizational hierarchy, tailor your emissions inventory accounting rollups to your specific needs by writing custom code to recalculate emissions inventories for entities in the organizational hierarchy structure.
9. In a single-level organizational hierarchy, when you recalculate the emissions inventory for a subsidiary account, the emissions from the subsidiary company's carbon footprints are aggregated and rolled up. If you have more than 500 thousand energy use and carbon footprint records, they aren't aggregated and rolled up to the parent company inventory. If you have more than 500 thousand energy use and carbon footprint records, we recommend that you dissociate this annual emissions inventory from a few carbon footprint records and try again.