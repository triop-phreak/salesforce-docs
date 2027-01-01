---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89964f412d3525c73fd3f6c5d37ab458054a7604ede985825cbaa824f2bdf400
title: Run the Pricing Worker Batch (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_schedule_pppserver.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_schedule_pppserver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 664fd8c83f05e75bb95723cfdd763139d5d137263237e66b041a7c3b32e286dc
description: To have the latest pricing conditions in the system, schedule the ScheduleCGCloudServiceComplexPricing APEX class that condenses information from complex pricing tables and creates pricing conditions as JSON text.
products:
  - Consumer Goods
release: "264"
---
# Run the Pricing Worker Batch (Enhanced Model)

To have the latest pricing conditions in the system, schedule the `ScheduleCGCloudServiceComplexPricing` APEX class that condenses information from complex pricing tables and creates pricing conditions as JSON text.

### Required Editions

Pair the Salesforce org with the Consumer Goods Cloud Processing Service.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51051e51">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51051e51 ">To schedule the pricing worker batch:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51051e51 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Penny
                Perfect Pricing</p>
            </td>
          </tr>
        </tbody>
      </table>

Run the pricing worker batch process on Consumer Goods Cloud Processing Services by scheduling the `ScheduleCGCloudServiceComplexPricing` APEX class.

After the scheduled time, you can check your APEX job to see whether the process is running.

#### See Also

- [Run an Apex Batch Process Manually](https://help.salesforce.com/s/articleView?id=ind.cg_task_manual_batch_process.htm&type=5&language=en_US)
- [CG Cloud Processing Services](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_pair_processing_service.htm&type=5&language=en_US)