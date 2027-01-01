---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbedaaaa65253713023f90c5f38f648e92552f44690f7ac5c0866b8285a16cc1
title: Get to Know the Claim Recovery Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_to_know_the_claim_recovery_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_claim_recovery_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6175eb0a3e47928f6b983f7f8787ab069d8c8ec1a31cf9fb8b48e1f24db254e
description: You can configure business processes to support several different recovery paths.
products:
  - Insurance
release: "264"
---
# Get to Know the Claim Recovery Workflow

You can configure business processes to support several different recovery paths.

Team members can:

- Pursue an estimated recovery amount against a target account.
- Accept a full reimbursement from the target account and finalize the recovery process.
- Accept a partial reimbursement from the target account and write off the rest if pursuing more isn't cost-effective.
- Accept a partial reimbursement from the target account and then pursue an additional amount through a standard process or legal action.

The status of each Claim Recovery record reflects the current state of that recovery attempt, such as Accepted Recovery, Accepted with Additional Pursuit, or Recovery Written Off.

Example: A claims agent pursues a $10,000 recovery amount against a third-party at fault for a loss. After a series of recoveries and additional pursuits, the agent accepts $9,000 in reimbursements and writes off the remaining $1,000.

Throughout the recovery effort, Claim Recovery records store each pursued and accepted amount, and the Financial Summary chart on the claim shows pursued and accepted amounts shrinking or growing over time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134756e74">
            <p style="margin-bottom:0;">Timeline Details</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134756e80">
            <p style="margin-bottom:0;">Claim Recovery Record and Financial Summary</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306704595116"><a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306704595116"><!-- --></a>Pursue $10,000</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-006c2373-e8a2-9dc3-1b71-a5c2d365550f-en.png__d42e1293185a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-006c2373-e8a2-9dc3-1b71-a5c2d365550f-en.png__d42e1293185a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_1pursue10k_record.png" alt="Claim Recovery record with pursued amount">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-f1f68d5f-5e53-2bab-4306-e111f1073d8a-en.png__d42e1293188a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-f1f68d5f-5e53-2bab-4306-e111f1073d8a-en.png__d42e1293188a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_1pursue10k.png" alt="Financial Summary with pursued recovery amount">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306704769912"><a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306704769912"><!-- --></a>Receive $6,000</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-4da68d75-fe43-b097-390e-2c7353092f3c-en.png__d42e1293196a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-4da68d75-fe43-b097-390e-2c7353092f3c-en.png__d42e1293196a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_2accept6k_record.png" alt="Claim Recovery record with accepted amount">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-ecbe40f4-b44f-d913-542d-430e13292479-en.png__d42e1293199a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-ecbe40f4-b44f-d913-542d-430e13292479-en.png__d42e1293199a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_2accept6k.png" alt="Financial Summary with accepted recovery amount">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;">Pursue $4,000 more</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-385ad7ab-daf2-8278-343e-44736967f234-en.png__d42e1293207a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-385ad7ab-daf2-8278-343e-44736967f234-en.png__d42e1293207a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_3accept6k_pursue4k_record.png" alt="Claim Recovery records with accepted amount and an additional pursuit">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-c8a1bf44-1428-cea3-290a-381085639bb7-en.png__d42e1293210a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-c8a1bf44-1428-cea3-290a-381085639bb7-en.png__d42e1293210a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_3accept6k_pursue4k.png" alt="Financial Summary with accepted and pursued recovery amounts">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;">Receive $2,000</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-41c6a2ea-722b-690a-d9b2-8ed8614a506a-en.png__d42e1293218a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-41c6a2ea-722b-690a-d9b2-8ed8614a506a-en.png__d42e1293218a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_4accept8k_record.png" alt="Claim Recovery records with accepted amounts from two pursuits">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-c130c569-3d56-d3c7-8c2e-bac685f512d6-en.png__d42e1293221a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-c130c569-3d56-d3c7-8c2e-bac685f512d6-en.png__d42e1293221a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_4accept8k.png" alt="Financial Summary with accepted recovery amounts from two pursuits">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;">Pursue $2,000 more</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-707e0d13-aeaa-fb60-552e-e41de1604cbb-en.png__d42e1293229a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-707e0d13-aeaa-fb60-552e-e41de1604cbb-en.png__d42e1293229a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_5accept8k_pursue2k_record.png" alt="Claim Recovery records with accepted amounts and an additional pursuit">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-7d7cb824-f6ef-48c9-2c4b-b4e5e642a22e-en.png__d42e1293232a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-7d7cb824-f6ef-48c9-2c4b-b4e5e642a22e-en.png__d42e1293232a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_5accept8k_pursue2k.png" alt="Financial Summary with accepted recovery amounts and an additional pursuit">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p style="margin-bottom:0;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306707961320"><a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306707961320"><!-- --></a>Receive $1,000</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-6e93ad5a-eff0-6807-2825-9974372ed146-en.png__d42e1293240a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-6e93ad5a-eff0-6807-2825-9974372ed146-en.png__d42e1293240a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_6accept9k_record.png" alt="Claim Recovery records with accepted amounts from three pursuits">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-8d95ef1f-dc25-d1e3-44ed-403e1c925339-en.png__d42e1293243a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-8d95ef1f-dc25-d1e3-44ed-403e1c925339-en.png__d42e1293243a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_6accept9k.png" alt="Financial Summary with accepted recovery amounts from three pursuits">
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Timeline Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e74 ">
            <p>Accept $1,000</p>
            <p style="margin-bottom:0;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306708449576"><a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-a3b4368b-2458-5425-56e8-f27b2ec49642_para-idm3303306708449576"><!-- --></a>Write off $1,000</p>
          </td>

          <td data-label="Claim Recovery Record and Financial Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d134756e80 ">
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-7686cf8d-2221-7ceb-ed76-78ad96e97747-en.png__d42e1293253a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-7686cf8d-2221-7ceb-ed76-78ad96e97747-en.png__d42e1293253a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_7accept9k_writeoff1k_record.png" alt="Claim Recovery records with accepted amounts and a write-off">
            </div>
            <div>
              <a name="insurance_get_to_know_the_claim_recovery_workflow__uuid-8d95ef1f-dc25-d1e3-44ed-403e1c925339-en.png__d42e1293259a1310"><!-- --></a><img style="width:600px;" id="insurance_get_to_know_the_claim_recovery_workflow__uuid-8d95ef1f-dc25-d1e3-44ed-403e1c925339-en.png__d42e1293259a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/chart_6accept9k.png" alt="Financial Summary with accepted recovery amounts from three pursuits">
            </div>
          </td>

        </tr>
      </tbody>
    </table>

## See Also

[_Financial Services Cloud Developer Guide_: ClaimRecovery](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_claimrecovery.htm)