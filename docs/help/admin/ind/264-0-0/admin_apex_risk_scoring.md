---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83d6edad134085aec1a282c715e4fb017ba046925e22cbf494022ed511e5f447
title: Recalculate Patient Risk Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_apex_risk_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_apex_risk_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc1567878a69e95171e3981e302b00aa23137a6a6304de54cad099c496fdc54
description: You can recalculate patient Centers for Medicare and Medicaid Services (CMS) risk scores in Health Cloud with a batch Apex job using the HcCMSRiskScoringScheduledJob class. You can either run the job manually as needed or schedule it. The patient risk scores are updated based on the recalculation results.
products:
  - Health
release: "264"
---
# Recalculate Patient Risk Scores

You can recalculate patient Centers for Medicare and Medicaid Services (CMS) risk scores in Health Cloud with a batch Apex job using the `HcCMSRiskScoringScheduledJob` class. You can either run the job manually as needed or schedule it. The patient risk scores are updated based on the recalculation results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Risk scores are recalculated for patient records that are affiliated with a care program and have the Recalculate flag set to `true`. The flag resets to `true` whenever a patient’s information changes.

- **[Recalculate Patient Risk Scores as Needed](https://help.salesforce.com/s/articleView?id=ind.admin_apex_run_recalculate_job.htm&release=264.0.0&type=5)**  
    Recalculate Medicare and Medicaid patient risk scores in Health Cloud as needed with a batch Apex job.
- **[Recalculate Patient Risk Scores at a Scheduled Time](https://help.salesforce.com/s/articleView?id=ind.admin_apex_recalculate_scheduled.htm&release=264.0.0&type=5)**  
    Recalculate Medicare and Medicaid patient risk scores in Health Cloud at a specific time with a batch Apex job.