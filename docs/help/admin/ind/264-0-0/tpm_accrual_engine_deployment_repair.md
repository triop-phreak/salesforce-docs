---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe859f5978df9f17456fc9e22373d10489fb2436c12f8241a45c840263d0180f
title: Repair Accrual Engine Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_engine_deployment_repair.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_engine_deployment_repair.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2fa4e642eab1804744fe66cb0c44cb908fafe593ad33152b4f29813f8aa74b
description: Check whether you deployed the Accrual Engine data kit outside Accrual Setup, and then restore the short component names that the Trade Promotion Management (TPM) accrual process requires.
products:
  - Consumer Goods
release: "264"
---
# Repair Accrual Engine Deployment

Check whether you deployed the Accrual Engine data kit outside Accrual Setup, and then restore the short component names that the Trade Promotion Management (TPM) accrual process requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion Management, Data Cloud, and CRM Analytics are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d116232e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116232e68 ">To repair Accrual Engine deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116232e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Check the deployment log. Run this query.
    
    ```
    
    SELECT DataKitName, ComponentName, DeploymentAction, DeploymentStatus, DeploymentError, CreatedDate
    FROM DataKitDeploymentLog
    WHERE DataKitName = 'sfm_LiabilityAccrualsEngine'
    ORDER BY CreatedDate DESC
     
    ```
    
    If component names start with `sfm_`, you deployed the kit directly.
2. Verify that the data transformations exist under their short names. Call these REST endpoints.
    
    ```
    GET /services/data/v68.0/ssot/data-transforms/ACCRUAL_DELTA_CALCULATION
    GET /services/data/v68.0/ssot/data-transforms/ACCRUAL_RULE_PROCESSING
     
    ```
    
    Both calls must return the data transformation. An `ITEM_NOT_FOUND` response confirms that the short component names are missing.
3. In Data Cloud, open **Data Lake Objects** and confirm that these objects exist without an `sfm_` prefix.
    
    - accrualrule\_\_dll
    - accrualrule\_stage\_\_dll
    - accrualoutput\_\_dll
    - accrualoutput\_stage\_\_dll
4. Create the correctly named components. Select an option. Don’t combine them.
    
     
    | Situation | what to do |
    | --- | --- |
    | Activate Accrual Engine is still Off | From Setup, go to Accruals Setup, turn on Activate Accrual Engine, and wait until deployment finishes. See [Enable the Accrual Engine](https://help.salesforce.com/s/articleView?id=ind.tpm_enable_accruals_engine.htm&type=5&language=en_US). |
    | Activate Accrual Engine shows as on | Run the deployment script for the accrual data kit from the CGCloudAddons static resource. Use this path when the engine is already activated. For example, to repair a wrong deployment or to deploy Accrual Engine fixes to the target Data Cloud environment. |
    
    Both options deploy the same components with the same short API names. Deployment is asynchronous. Don’t rely on the immediate response. Poll DataKitDeploymentLog until every component row is successful and DeploymentError is empty.
5. Before you run the accrual process, verify the deployment.
    1. Repeat the REST endpoint and Data Lake Object checks. Confirm that all checks pass.
    2. Confirm that both data transformations show as active.
    3. Run the accrual process and check row counts, not only job status.
        
        `ACCRUAL_DELTA_CALCULATION` writes the `*_stage` objects that `ACCRUAL_RULE_PROCESSING` reads. Rule processing alone can report success while writing zero rows.
6. To remove the `sfm_` duplicate components, open a Salesforce Support case. You can’t delete them yourself. Idle duplicates don’t break accruals, but they use Data Cloud storage and can confuse later troubleshooting.
    
    Include this information in your case:
    
     
    | item | details |
    | --- | --- |
    | Org ID | 15-character or 18-character ID |
    | Data Cloud Tenant ID | From **Data Cloud Setup** |
    | Instance | Org Instance code |
    | Objects to remove | sfm\_ACCRUAL\_DELTA\_CALCULATION, sfm\_ACCRUAL\_RULE\_PROCESSING, and their record IDs |
    | Evidence | DataKitDeploymentLog rows from step [1](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_engine_deployment_repair.htm&release=264.0.0&type=5) |
    | Ask | Remove the data-kit lock on these data transformations, then delete them |
    
    If the issue affects more than one org, list every org ID in the same case.