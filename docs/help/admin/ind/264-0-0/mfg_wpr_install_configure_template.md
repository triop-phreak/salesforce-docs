---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f366d240a4484c377aff48614f25b5523d5d6eb619f9288d03a4a9734dd12245
title: Install and Configure the Warranty Parts Return Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_install_configure_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_install_configure_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: addd5b9a0b421522b4d30f3fdb73b28cedfccd985f7a2aa650927a9c8c39c53a
description: Install the Warranty Parts Return template from Unified Catalog, connect its Product2 record to the intake OmniScript, and activate the service process.
products:
  - Manufacturing
release: "264"
---
# Install and Configure the Warranty Parts Return Template

Install the Warranty Parts Return template from Unified Catalog, connect its Product2 record to the intake OmniScript, and activate the service process.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110441e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110441e80 ">To install a Unified Catalog template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110441e80 ">
              <p>Unified Catalog Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Unified Catalog**.
2. Go to the **Home** tab, and then click **Templates**.
3. Search for and open the **Warranty Parts Return** template.
4. Review the Install Template modal, and then click **Install**.
    
    The modal includes an **Associated Service Process Name** field and a **Description** field, both pre-filled, and a **Deploy as Active** toggle. Unified Catalog creates a Product2 record for the service process. In the **Catalog** dropdown, select the catalog that you want this service process to belong to. If you need a new catalog, create it first from the Catalogs tab of the Product Catalog Management app.
5. Open the Product2 record and copy its record ID from the URL.
6. From Setup, go to **Omnistudio Settings**, and then enable **Omnistudio Metadata**.
7. From the App Launcher, search for and select **OmniScripts**.
8. Open the multilingual Warranty Parts Return OmniScript by clicking its name, and then click **New Version** in the top-right toolbar.
    
    The OmniScript has Name WarrantyClaimsManagementPartsReturn, Type WarrantyClaimsManagement, SubType PartsReturn, and Language Multi-Language. Clicking its name opens it in OmniScript Designer. Don't use the row-level action menu, which offers only Deactivate and Manage Version.
9. In the **SetProductId** Set Values element, set **ProductId** to the Product2 record ID that you copied.
10. Save and activate the OmniScript version.
11. On the Warranty Parts Return Product2 record, open the Intake Form configuration step, and then click **Attach** an existing form to attach the OmniScript version.
12. Activate the Product2 record.