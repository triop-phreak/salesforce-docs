---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a767ce6e342c3ae2ceeca3887f9291d3524bfdbb3c18cf178e34145e4984cca
title: Generate Configuration Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_create_sample_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_create_sample_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61b5f580a1072bddef6aa708a461153930c8aad270b71584ffdb1a473af8be8d
description: Run Execute Anonymous scripts in a sandbox or development org to generate starter account, promotion, and tactic templates, metadata wizard configurations, and Business Object API records for testing TPM.
products:
  - Consumer Goods
release: "264"
---
# Generate Configuration Records

Run Execute Anonymous scripts in a sandbox or development org to generate starter account, promotion, and tactic templates, metadata wizard configurations, and Business Object API records for testing TPM.

### Required Editions

To quickly start working with Trade Promotion Management (TPM), generate initial configuration records. Use these configuration records to test the TPM features.

Extend and configure this data to suit your business needs. You can generate these records on both sandbox and development orgs.

You can generate these configuration records:

- A set of account, promotion, and tactic templates along with their KPI sets and KPI definitions.
- Default Metadata Wizard Configurations for the New Promotion wizard. These records are required for the wizard to work properly.
- Default Promotion Business Object API

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113470e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113470e72 ">To generate configuration records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113470e72 ">CGCloud Business Admin</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Developer Console**.
2. Click **Debug**, and then click **Open Execute Anonymous Window**.
3. To create account, promotion, and tactic templates along with their KPI sets and KPI definitions, run the script, and then click **Execute**.
    
    - ```javascript
        // For Sales Organization 0001
        cgcloud.TPMSetupData.setupTemplates();
        
        // For other Sales Organizations
        cgcloud.TPMSetupData.setupTemplates('<sales org name>');
        ```
    
    The script creates records for these objects:
    
    - KPI Definition
    - KPI Set KPI Definition
    - KPI Set
    - KPI Map
    - Condition Search Group
    - Condition Search Rule
    - Account Template
    - Fund Template
    - Fund Transaction Template
    - Payment Template
    - Product Assortment Template
    - Product Template
    - Promotion Template Hierarchy
    - Promotion Template Tactic Template
    - Promotion Template
    - Tactic Template Cond Creation Def
    - Tactic Template Fund Template
    - Tactic Template
    - UI Contract
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note UI contracts aren't supported any longer. To customize Trade Promotion Management, configure smart UI Lightning Web Components (LWCs).
    - RBF Template
    - Sales Organization
    - Week Day Share Profile
4. To create metadata wizard configurations, run this script, and then click **Execute**.
    
    - ```javascript
        // For Sales Organization 0001
        cgcloud.TPMSetupData.setupMetadataWizard();
        
        // For other Sales Organizations
        cgcloud.TPMSetupData.setupMetadataWizard('<sales org name>');
        ```
    
    The script creates records for the Metadata Wizard Configuration object.
5. To create BO API configurations, run this script, and then click **Execute**.
    
    - ```javascript
        // For Sales Organization 0001
        cgcloud.TPMSetupData.setupBOApi();
        
        // For other Sales Organizations
        cgcloud.TPMSetupData.setupBOApi('<sales org name>');
        ```
    
    The script creates records for these objects:
    
    - BO API Entity
    - BO API Output Entity
    - BO API Step Input\_Structure
    - BO API Workflow Entity
    - BO API Workflow Step
    - BO API Workflow Workflow Step
    - BO API Workflow
    - BO API

Track the run status on the **Batch Run Status** tab.