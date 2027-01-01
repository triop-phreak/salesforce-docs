---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8af0b9587dcb23212fa1639fd6d963fde45e10f537d484a59889daa5b6f28d5f
title: Configure State Distributor License Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_state_distributor_license_valid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_state_distributor_license_valid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97a5d4d2c310464af4e74e14fba227ef4b2cfae93b6f7de027665119f27bcafa
description: Configure SDL validation to verify that healthcare professionals can receive samples categorized as dangerous drugs, such as Terminal Distributor of Dangerous Drugs (TDDD).
products:
  - Life Sciences
release: "264"
---
# Configure State Distributor License Validation

Configure SDL validation to verify that healthcare professionals can receive samples categorized as dangerous drugs, such as Terminal Distributor of Dangerous Drugs (TDDD).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d55707e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55707e74 ">Create and manage business license and business license product records, update
              product data, and translate custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55707e74 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55707e74 ">Access the Admin Console to enable SDL validation and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55707e74 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that this data is set up.

- Create business license records for your accounts with **Compliance Scope** set to State Distributor License. Make sure to populate the **Contact Point Address**, **State Distributor License Category**, and **License Number**.
- For Limited Category II or III licenses, create business license product records to link specific products to licenses.
- Assign the appropriate **SDL Category** to your life science marketable product records.

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Select **Admin Console**, and then select **License Management**.
3. Select **State Distributor License Setup**.
4. Enable SDL validation for the applicable states.
    
    Licenses are validated according to these rules.
    
    - If a product has no SDL Category, the license bypasses validation.
    - If the account address is marked as exempt, the user can provide Category II or III products.
    - HCPs with a Category II or III license can receive Category II products.
    - HCPs with a Category III license can receive Category III products.
    - HCPs with limited category licenses can only receive samples defined in a Business License Product record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Licenses are validated during signature capture, document ID capture, or visit submission.
5. If needed, rename the **SDL** label.
    1. From Setup, use the Quick Find box to find and select **Custom Labels**.
    2. Find the StateDistributorLicense label, select the name, and select **New Local Translations/Overrides** to define a new value.
6. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").