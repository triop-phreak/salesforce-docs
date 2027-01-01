---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28df602088924c9ed2806880989428518f02641fc807cb5f958b2965b0c9c5a2
title: Considerations and Requirements for Service Revenue Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_service_revenue_analytics_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_service_revenue_analytics_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3258dcdbcb39d35fce3ea316043a284b94b30f28ce431a4b267a0cb330ff7ee4
description: Before setting up the app, ensure your organization meets these requirements.
products:
  - Manufacturing
release: "264"
---
# Considerations and Requirements for Service Revenue Analytics

Before setting up the app, ensure your organization meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Manufacturing and Data 360 enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## License and Org Requirements

- Manufacturing and Data 360 must be enabled and fully provisioned.
- Asset Lifecycle Management must be enabled in Setup.
- The [Customer 360 Data Model must be installed](https://help.salesforce.com/s/articleView?id=analytics.tua_create_c360_sdm.htm&type=5&language=en_US).
- A connection between Data Cloud and your local Salesforce org must be active.
- Users must be assigned the following platform licenses and add-ons:
    - ManufacturingCloudForService, ManufacturingFoundationAddOn, IndustriesFieldServiceAddOn.
    - WarrantyClaimsForFieldServiceAddOn, WarrantyLifecycleMgmtAddOn, ClaimsManagementFoundation.
    - EntitlementsAddOn, IndustriesServiceExcellenceAddOn, InventorySearchAndTransferAddOn.
    - CriteriaBasedSearchAndFilterAddOn.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Tableau Next Consumer license is provided out-of-the-box (OOTB) for users who only need to view assets. The Tableau Next Admin license is required for users who need to edit or create new assets. For more information, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US)

## User Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23984e119">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23984e119 ">To set up the app, run pre-checks, and manage data refreshes.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23984e119 ">Tableau Next AND Data Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23984e119 ">To view and interact with the dashboards.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23984e119 ">Warranty Lifecycle Management, Warranty Claims for Field Service, Criteria
              Based Search and Filter, Inventory Search and Transfer, Industries Service
              Excellence, Service Console for Manufacturing, and Tableau Next.</td>

          </tr>
        </tbody>
      </table>

## Object Settings

Ensure that these objects are enabled.

- Account
- Asset
- Case
- Contact
- Opportunity
- OrderItem
- Order
- Product2
- WorkOrder
- WorkOrderLineItem
- AssetWarranty
- ContractLineItem
- ServiceContract

## Limitations

- The app requires active data synchronization between Data Cloud and service-related objects such as Assets and Work Orders.
- Data accuracy depends on proper mapping of service contracts, work orders, and revenue data into the Data Cloud model.
- Ensure relevant Data Kits are updated to the latest version to support the dashboard metrics.

For more information on Tableau Next specific limitations and considerations, see [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&type=5&language=en_US)