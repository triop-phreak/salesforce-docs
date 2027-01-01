---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c36da118ff38244a92be9bbf8c047f4150df956b5cc7ec8cf60e45e409094c64
title: Prepare Your Org for Warranty Parts Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d239d13e4884dc9c8566353655219687e87e109536f65cf25dcc387e16ad8fd
description: Provision the required licenses, assign permission set licenses, turn on features, and prepare the records that the Warranty Parts Return service process uses.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Warranty Parts Return

Provision the required licenses, assign permission set licenses, turn on features, and prepare the records that the Warranty Parts Return service process uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119747e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119747e80 ">To assign permission set licenses to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119747e80 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119747e80 ">To turn on Manufacturing and Warranty Lifecycle Management features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119747e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Confirm that the required foundation features are set up.
    
    - Manufacturing Foundation
    - Warranty Lifecycle Management
    - OmniStudio
    - Unified Catalog Management
2. Provision the required add-on licenses.
    
    - ManufacturingFoundationAddOn
    - WarrantyLifecycleMgmtAddOn
    - IndustriesFieldServiceAddOn
    - IndustriesServiceExcellenceAddOn
    - OmniStudioDesignerAddon
    - OmniStudioMonthlyFixedEntitlement
    - OmniStudioMonthlyPerUnitEntitlement
    - OmniStudioRuntimeAddon
    - OmniStudioRuntimeCCAddon
    - UnifiedCatalogAddOn
    - ServicePartReturnAddOn
3. Provision the required platform licenses.
    
    - OmniStudio
    - OmniStudioMonthlyFixedEntitlement
    - OmniStudioMonthlyPerUnitEntitlement
4. Assign these permission set licenses to users.
    
    - Manufacturing Foundation User
    - Claims Management Foundation
    - Industry Service Excellence
    - Omnistudio Admin
    - Omnistudio User
    - Unified Catalog Admin
    - Warranty Lifecycle Management Psl
    - Service Part Return Management
    - Product Service Campaign
5. Turn on these features in Setup.
    
    - Warranty Lifecycle Management, under **Setup** | **Feature Settings** | **Manufacturing** | **Warranty Lifecycle Management Settings**
    - Asset Service Lifecycle Management and Product Service Campaign Management, under **Setup** | **Feature Settings** | **Asset Service Lifecycle Management Settings**
    - Context Definitions, under **Context Service Settings**
6. Create these records in dependency order.
    
    - Tier 0 — Product2: Products and replacement parts
    - Tier 1 — Contact: Customer or partner contacts
    - Tier 2 — Asset: Product assets or other assets
    - Tier 3 — ClaimItem: Claimed asset items
    - Tier 4 — ClaimCoveragePaymentDetail: Part replacement line items
    - Tier 5 — Location: Inventory and shipping sites
    - Tier 5 — AssociatedLocation: Account-to-location relationships
    - Tier 6 — ClaimParticipant: Claim contact roles
    
    This list shows the records that the Warranty Parts Return service process uses at runtime. To build valid test data, you might also need to create the parent records that these records depend on, such as a warranty claim for each claim item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Confirm that Return Order supports Process Type ServicePartReturn. The fulfillment flow doesn't set Processing Plan or Repayment Method.