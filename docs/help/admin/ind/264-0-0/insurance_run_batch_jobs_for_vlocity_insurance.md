---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ce6b9f6f3ffb074f3d4a5ca7db3505157829135de8296573a093078de9c4009
title: Run Batch Jobs for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_run_batch_jobs_for_vlocity_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_run_batch_jobs_for_vlocity_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95131200f55863b3c0aa15b682f4d29707e73278c0159d02351c6542d248d399
description: Insurance provides several Apex batch jobs that correct incomplete or erroneous Insurance records in your org. Run these batch jobs to initiate them.
products:
  - Insurance
release: "264"
---
# Run Batch Jobs for Insurance

Insurance provides several Apex batch jobs that correct incomplete or erroneous Insurance records in your org. Run these batch jobs to initiate them.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. Paste one of these code blocks into the **Enter Apex Code** dialog box.
    
    Run Fix Product Attribute Metadata batch job:
    
    ```
    vlocity_ins.FixProductAttribJSONBatchJob attrJSONBatchJob = new vlocity_ins.FixProductAttribJSONBatchJob();ID batchprocessid3 = Database.executeBatch(attrJSONBatchJob);System.debug ('Fix attribute JSON:' + batchProcessId3);
    ```
    
    Add Source Type Product Attribute Rules batch job:
    
    ```
    vlocity_ins.AttributeRuleUpgradeBatch upgradeAttrRuleBatchJob = new vlocity_ins.AttributeRuleUpgradeBatch();ID batchProcessId2 = Database.executeBatch(upgradeAttrRuleBatchJob);System.debug('Add source type to attribute rule process id:' + batchProcessId2);
    ```
    
    Fix Incomplete Override Definition batch job:
    
    ```
    vlocity_ins.FixIncompleteOverrideDefinitionBatch fixOverrideBatchJob = new vlocity_ins.FixIncompleteOverrideDefinitionBatch();ID batchProcessId1 = Database.executeBatch(fixOverrideBatchJob);System.debug('Fix Incomplete Override Definition process id:' + batchProcessId1);
    ```
4. Click **Execute**.
5. Repeat steps 3 and 4 with the remaining code blocks.