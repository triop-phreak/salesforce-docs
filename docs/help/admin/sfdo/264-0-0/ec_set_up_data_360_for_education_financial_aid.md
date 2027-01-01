---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6168b68241378092fe86b1fce6bb4d5459c445427065f678b18c0f985f52cd6
title: "Set Up Data 360 for Education: Financial Aid"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_data_360_for_education_financial_aid.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_360_for_education_financial_aid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34dbd04a2906753e05a368f7b8cc92ea917eb7b0d40b96173d12e888d40b3c9f
description: Set up the Data 360 and Agentforce for Education elements required to ingest and map your external financial aid management system data. Your data grounds the Financial Aid agent and powers the financial aid Lightning web components, so both can provide personalized, accurate information about a student's financial aid package. Complete these tasks in order.
products:
  - Education
release: "264"
---
# Set Up Data 360 for Education: Financial Aid

Set up the Data 360 and Agentforce for Education elements required to ingest and map your external financial aid management system data. Your data grounds the Financial Aid agent and powers the financial aid Lightning web components, so both can provide personalized, accurate information about a student's financial aid package. Complete these tasks in order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with with these enabled licenses and add-ons:
              </p>
              <ul>
                <li>Education Cloud license</li>

                <li>Agentforce for Education add-on license</li>

                <li>Data 360 as part of an Agentforce add-on or as a standalone license</li>

              </ul>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d102227e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102227e89 ">To configure Data 360 for Financial Aid:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102227e89 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Data Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, review the field values that the financial aid components require. The components and agent display data correctly only when your source data uses the expected values. If your system uses different values, remap them before you map your data to the DMOs. See [Financial Aid Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_components.htm&release=264.0.0&type=5 "Learn how the financial aid components display data and calculate totals for students, prospects, and staff.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Map every entity and field to a Data Model Object, even ones you don't plan to use. Create a Data Stream for every DMO in the data model, even if the stream ingests no data. Without a Data Stream for every DMO, Data Cloud can't create the data graph. For the fields you must map on each DMO, see [Financial Aid Data Model Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5 "Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.").

- **[Financial Aid Data Model Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5)**  
    Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.

## Configure the Data 360 Salesforce Connector Permission Set

Give the Salesforce connector access to the Education Cloud objects that hold your financial aid data.

1. In **Setup**, find and select **Permission Sets**.
2. Click **Data Cloud Salesforce Connector Permission Set**.
3. Click **System Permissions**, and then click **Edit**.
4. Select **Access Education Cloud Objects**.
5. Save your changes.
6. Click **Object Settings**.
7. Ensure that the permission set includes **Read Access** and **View All Records** for the required financial aid objects.
8. Save your changes.

## Ingest and Map Your Financial Aid Data

Create the data streams that bring in your financial aid data, and map both the Person Account objects and the financial aid objects.

1. Create data streams to ingest financial aid data from your external financial aid management system.
    
    For detailed instructions, see [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US).
2. Map the Data Model Objects (DMOs) that support **Person Account** creation in this order.
    
    Your identity resolution ruleset uses these DMOs to match each student to a Person Account. For the fields to map, see [Required Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)
    
    Important Populate the Individual DMO first because other DMOs link to it.
    
    | DMO | Description |
    | --- | --- |
    | IndividualDmo | Represents the student. |
    | ContactPointEmailDmo | Stores the student's email address. Set `PrimaryFlag` to true for the primary email. |
    | ContactPointPhoneDmo | Stores the student's phone number. Map this DMO if your identity resolution ruleset matches on phone number. |
    | ContactPointAddressDmo | Stores the mailing address for residency determination and tuition calculation. Map this DMO if your identity resolution ruleset matches on address. |
3. Map the **Financial Aid DMOs** to your financial aid system in this order.
    
    For more information, see [Financial Aid Data Model Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5 "Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.").
    
    - BenefitDmo
    - LearnerFinancialAidApplicationDmo
    - ApplicationDmo
    - BenefitAssignmentDmo
    - RequiredDocumentDmo
    - BenefitDisbursementPeriodDmo
    - LearnerCostSummaryDmo
    - LearnerCostItemDmo
    - LearnerFinancialAidStandingDmo
    - BenefitDisbursementDmo
    - BenefitDisbursementHoldDmo
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)
    
    Tip
    
    If your financial aid management system stores values other than the ones these fields expect, create a formula field on your Data Stream to derive the correct value during ingestion. In your Data Stream, click **New Formula Field**, write a transformation formula that maps each of your source values to the value the field expects, and map the formula field to the DMO instead of the original source field. This approach preserves your original source values and keeps your data compatible with the financial aid components.
    
    For `DisbursementStatusCategory`, map each of your source statuses to Paid or Scheduled, and leave any other status blank so that it's excluded from both totals. For `IsCanceled`, set the value to true when your source status means the award is canceled, and false otherwise. For the values that each field expects, see [Financial Aid Data Model Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5 "Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement."). For formula syntax, see [Formula Functions for Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_functions.htm&language=en_US).
4. Activate your configured data streams to begin data ingestion.

## Set Up Identity Resolution

Create an identity resolution ruleset that matches each student in your financial aid system to a Person Account in Salesforce. The components and agent use the unified profile to find a student's financial aid data. If the ruleset doesn't match a student, the components and agent can't show that student's financial aid data.

Before you begin, map both sources of student data to the Individual and Contact Point DMOs.

- Map your Salesforce Contact data stream. Map the Contact ID to the primary key of each DMO and to the Party ID field on the Contact Point DMOs.
- Map the student data from your financial aid system. Map the student ID to the primary key of each DMO and to the Party ID field on the Contact Point DMOs.

For the fields to map, see [Required Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5).

1. In Data 360, create an identity resolution ruleset on the Individual DMO, and enter FINA as the Ruleset ID.
    
    The ruleset ID becomes part of the names of the unified DMOs that the ruleset creates, Unified Individual FINA and Unified Link Individual FINA. The data graph and the data governance tags use these DMOs.
2. Add match rules for Fuzzy Name and Normalized Email.
    
    For Fuzzy Name, set the first name to Fuzzy - Medium Precision and the last name to Exact. For Normalized Email, set the match to Exact Normalized.
3. Keep the default reconciliation rules.
4. After all your data streams finish refreshing, publish and run the ruleset.
5. Confirm that the ruleset shows a non-zero consolidation rate.
    
    A rate of zero means that the ruleset didn't match any records. Check that both your Salesforce Contact data and your financial aid student data are mapped to the Individual and Contact Point Email DMOs. See [Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset.htm&language=en_US).

## Grant Portal Users Access to Financial Aid Data

Create a data governance policy so that authenticated Experience Cloud portal users can query their own financial aid data.

1. In **Setup**, find and select **Data Cloud**, and then select **Data Governance**.
2. Click **Policies**, and then click **New**.
3. Create an object-level security (OLS) permit policy that uses the `ExternalData.Visibility.Portal` tag.
    
    This standard tag belongs to the Portal access level classification. The policy grants authenticated portal users access to tagged data and restricts each user to data associated with their verified contact record.
4. In Data Cloud, go to **Data Models**. For each financial aid DMO, click **Manage Tags**, and attach the `ExternalData.Visibility.Portal` tag to the object and its fields.
    
    Tag these DMOs.
    
    - Unified Individual FINA
    - Unified Link Individual FINA
    - Individual
    - Benefit
    - Benefit Assignment
    - Benefit Disbursement
    - Benefit Disbursement Hold
    - Benefit Disbursement Period
    - Application
    - Learner Financial Aid Application
    - Learner Financial Aid Standing
    - Learner Cost Summary
    - Learner Cost Item
    - Required Document

After you set the policy, authenticated Experience Cloud portal users can query financial aid data from Data Cloud, and each user sees only data associated with their verified contact record.

## Validate the Data Graph

This task is optional. Confirm that the data graph contains the expected financial aid data.

1. In Data Cloud, open **Data Explorer**. In the **Select an Object Type** dropdown, select **Data Graphs**, and then select your financial aid data graph from the **Select an Object** dropdown.
2. Search for a specific student record, and confirm that a Contact Id is present as one of the unified individual IDs.