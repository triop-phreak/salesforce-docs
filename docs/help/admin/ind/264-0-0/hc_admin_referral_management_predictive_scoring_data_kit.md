---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66dd4c69544cc95c963c7f64e1baa53d0e18e699c7bd1904465d818d2f70a9b2
title: Install the Health Cloud Scoring Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4635209606285fbfdbdc5a698a4636b104a686a19ac13975139f6274f9c87ffd
description: To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud.
products:
  - Health
release: "264"
---
# Install the Health Cloud Scoring Data Kit

To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with Health Cloud and Data Cloud</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d234319e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234319e79 ">To open Data Cloud Setup and deploy data kits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234319e79 ">
              <p>System Administrator profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The scoring model reads data model objects (DMOs) in Data 360 not Health Cloud records. The data kit sets up the streams that carry `ClinicalServiceRequest` and related objects into those DMOs. If you skip this task, the DMOs that the model expects are missing or empty, and the readiness checks fail when you install the template.

## About the Data Kit

The **Health Cloud Scoring** data kit creates a stream group named **CSRScore**. The bundle contains four streams.

 
| Source Object | Target DMO |
| --- | --- |
| Clinical Service Request | `ClinicalServiceRequestDmo` |
| Clinical Service Request Detail | `ClinicalServiceRequestDetailDmo` |
| Diagnostic Summary | `DiagnosticSummaryDmo` |
| Health Condition | `PatientHealthConditionDmo` |

- The Diagnostic Summary and Health Condition streams feed the optional features Diagnostic Summary Category and Patient Health Condition Severity. If you leave that data unmapped, those features stay empty.
- A formula field in the Clinical Service Request stream converts `IsAccepted` into the `IsAccepted` field on the DMO. The default training label uses that field.
- The model doesn't use the Clinical Service Request Detail stream, although the kit deploys it.

## Deploy the Data Kit

To create the data streams, deploy the CSRScore bundle.

1. In Data 360, start a new data stream, and select your Salesforce org as the source.
2. Switch to **View Bundles**, and select **CSRScore**.
    
    The bundle details show a Standard Data Bundle that contains four objects: Clinical Service Request, Diagnostic Summary, Clinical Service Request Detail, and Health Condition.
3. Review the fields that Data 360 ingests into each data lake object (DLO).
    
    On **ClinicalServiceRequest**, Data 360 preselects 50 standard fields.
4. Leave **Batch Ingestion** unselected to use streaming ingestion.
5. Complete the wizard.

Data 360 creates the DLOs and maps them to the Clinical Service Request, Diagnostic Summary, Clinical Service Request Detail, and Patient Health Condition DMOs.

## Verify the DMO Field Mappings

To confirm that the model can read your data, check the field mappings on each DMO.

1. From the App Launcher, open **Data Streams**.
2. Open the stream, and then open its mapping view.
3. Confirm that each stream maps to its DMO.
4. On the Clinical Service Request DMO (`ssot__ClinicalServiceRequest__dlm`), confirm these required mappings.
    
      
    | Field | API Name | Used For |
    | --- | --- | --- |
    | Id | `ssot__Id__c` | Record identifier, readiness check, and writeback match key |
    | Clinical Service Request Priority | `ssot__ClinicalServiceRequestPriority__c` | Always-included feature and readiness check |
    | Clinical Service Request Start Date | `ssot__ClinicalServiceRequestStartDate__c` | Always-included request age feature and readiness check |
    | Clinical Service Request Status | `ssot__ClinicalServiceRequestStatus__c` | Training label (Active or Completed fallback) |
    | Clinical Service Request Type | `ssot__ClinicalServiceRequestType__c` | Include Clinical Service Request Type feature |
    | Accepted | `ssot__IsAccepted__c` | Boolean training label |
    | Diagnostic Summary Id | `ssot__DiagnosticSummaryId__c` | Include Has Diagnostic Summary feature (lookup) |
    | Patient Health Condition Id | `ssot__PatientHealthConditionId__c` | Include Has Patient Health Condition feature (lookup) |
5. Optional: On the Diagnostic Summary DMO (`ssot__DiagnosticSummary__dlm`), confirm that **Diagnostic Summary Category** (`ssot__DiagnosticSummaryCategory__c`) is mapped.
    
    The Include Diagnostic Summary Category feature uses this field.
6. Optional: On the Patient Health Condition DMO (`ssot__PatientHealthCondition__dlm`), confirm that **Health Condition Severity** (`ssot__HealthConditionSeverity__c`) is mapped.
    
    The Include Patient Health Condition Severity feature uses this field.

The data transforms read the Clinical Service Request DMO fields directly, so those mappings are required. Without the optional mappings, the related features stay empty, but the template still installs.

## Confirm That Data Is Flowing

To avoid a failed readiness check, make sure that the streams ingest enough records.

1. After the streams run, check the `ClinicalServiceRequest` DMO.
2. Confirm that it contains at least 400 records.

An empty DMO fails the readiness check when you install the template.