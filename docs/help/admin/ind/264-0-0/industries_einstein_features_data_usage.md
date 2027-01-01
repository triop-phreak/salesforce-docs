---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b9cbdf6d0f5811de3359ec2010207679f823f8e2021c3d6e3f17e9c4194319d
title: Einstein and Data Usage in Industries Clouds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_features_data_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_features_data_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4585e6a712369c54c63f1e776c0a4bdadc6e51c453ce15a3330ac64276be837d
description: Einstein is built on data. Review this table to understand the type of data used by Einstein features in various Industries clouds.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Einstein and Data Usage in Industries Clouds

Einstein is built on data. Review this table to understand the type of data used by Einstein features in various Industries clouds.

The table lists the customer data that’s submitted by the customer to Salesforce services as defined in the [Main Services Agreement (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf). The table also indicates which features use global models trained on customer data. These models look for aggregated, anonymous trends across multiple Salesforce customers. If an Einstein feature uses a global model, the customer can opt out of the global model and have control over whether their data contributes to global models. For more information on how to control how your data is used, see [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e59">Cloud or Product</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e62">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e65">Customer Data and Salesforce Objects Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e68">Usage Data Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e71">Global Model Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188e75">Generative AI Model Used</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Consumer Goods</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Health assessment and inventory deviations of an account.</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Order__c, Order_Item__c, Account, Visit, Asset, Customer_Task__c, Visit_Job__c,
            Asset_Audit__c, Product2, Units_of_Measure__c, and Tour__c</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Consumer Goods</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Summarizing Account Records, Providing Upselling Assistance, and Visit
            Management</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Order__c, Order_Item__c, Account, Visit, Asset, Customer_Task__c, Visit_Job__c,
            Asset_Audit__c, Product2, and Units_of_Measure__c</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Consumer Goods</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Smart Selling Visit Recommendation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Id, model_score, predictor 1, predictor 2, predictor 3, impact1, impact2, impact3,
            start_date, end_date, retail_store</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Consumer Goods</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Trade Promotion Optimization - Baseline Sales Volume Forecast </td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Customer Extension, Account, Product, Product Manager, Sales Organization User, TPO UP
            Account Category to Model</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Salesforce Contracts</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Contracts AI</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">ClauseCatgConfiguration, ContractDocumentVersion, ContractDocumentReview,
            ContractDocVerContentDoc, ContractDocVersionSection, ContractType, ContractTypeConfig,
            DocumentAuthoredContent, DocumentClause, DocumentClauseSet, DocumentEnvelope,
            DocumentTemplate, DocumentTemplateConfig, DocumentTemplateSection, ExternalDocStorageConfig,
            Obligation.</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">Yes</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI 3.5 Turbo</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Education Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Academic Insights</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Academic Session Attendance, Academic Term, Enrollment, Contact Profile, Course
            Offering Activity Grade, Course Offering Attendance, Course Offering Participant,
            Course Offering Participation, Course Offering Rubric, Learner Program, Record Alert,
            Academic Term, Contact, Course Offering, Learning Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">OpenAI GPT 5 mini</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Education Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Advising Summary for Advisors</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Academic Term, Assessment, Care Plan, Case, Interaction Summary, Academic Term
            Enrollment, Assessment Envelope Item, Assessment Question Response, Assessment
            Question Version, Contact, Program, Program Enrollment, Pulse Check, Record
            Alert</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">OpenAI GPT 5 mini</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Education Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Mentoring Summaries</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Mentoring Profile</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">
            <p>Prompt response: Configurable by admins, default - OpenAI GPT 5 mini
            </p>
            <p style="margin-bottom:0;">Similarity score: OpenAI Text Embedding 3 Large</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Education Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Skills Generator</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Learning Course, Learning Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">OpenAI model selected by the Einstein gateway</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Education Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Intelligent Question Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Benefit, Program, Assessment Question Config, Assessment Question Set
            Config</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">
            <p>Education Cloud program template: OpenAI GPT 5 mini</p>
            <p style="margin-bottom:0;">Discovery Framework
              template: OpenAI GPT 4 Omni</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Wealth Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Subscriber Churn Prediction (B2C)</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Subscription Data - Account, Branch Unit, Branch Unit Customer, Case,
            FinServ__ChargesAndFees__c, Task</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Wealth Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Product Recommendations - Next Best Product</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Case,Contact, Financial Account, Financial Account Transaction, Task</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Wealth Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Predict Likelihood to Add Assets for Wealth Management Analytics</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Branch Unit, Branch Unit Customer, Case, Contact, Financial Account,
            FinServ__ChargesAndFees__c, Product, Record Type, Task</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Wealth Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Predict Client Churn Risk for Wealth Management Analytics</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Branch Unit, Branch Unit Customer, Case, FinServ__ChargesAndFees__c,
            Task</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Retail Banking and Wealth Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Churn Prediction in Retail Banking and Wealth Management</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Branch Unit, Branch Unit Customer, Case, FinServ__ChargesAndFees__c,
            Task</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Financial Services - Insurance</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Likelihood of Insurance Policy Renewal</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Task, InsurancePolicyParticipant, User, InsurancePolicyAsset, InsurancePolicyCoverage,
            Account, Lead, Contact, InsurancePolicy, Event, RecordType, Insurance Policy, UserRole,
            Claim</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Likelihood of Appointment No Show</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">WorkType, Account, Contact, RecordType, ServiceAppointment</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Likelihood to Prior Auth SLA Breach</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Care Diagnosis, Care Request, Care Request Drug, Care Request Item, Care Request
            Reviewer, Case</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Pharmacy Benefits Verification - Call Script Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, Coverage
            Benefit Item Limit</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Pharmacy Benefits Verification - Benefits Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, Coverage
            Benefit Item Limit</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Patient Program Outcome Management - Program Outcome Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Outcome, Outcome Activity, Indicator Definition, Indicator Assignment, Indicator
            Performance Period, Indicator Result, Time Period, Care Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Patient Program Outcome Management - Program Outcome Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Outcome, Outcome Activity, Indicator Definition, Indicator Assignment, Indicator
            Performance Period, Indicator Result, Party Indicator Result, Time Period, Care
            Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Health</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Services Pathway and Bundling Recommendations</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Care Diagnosis,Care Request, Care Request, Drug,Care Request Extension, Care
            Request Item, Case, Code Set,Healthcare Facility, Healthcare Provider</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Pharmacy Benefits Verification - Call Script Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, Coverage
            Benefit Item Limit</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Pharmacy Benefits Verification - Benefits Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, Coverage
            Benefit Item Limit</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Patient Program Outcome Management - Program Outcome Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Outcome, Outcome Activity, Indicator Definition, Indicator Assignment, Indicator
            Performance Period, Indicator Result, Time Period, Care Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Patient Services Program</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Patient Program Outcome Management - Patient Outcome Summary Generation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Outcome, Outcome Activity, Indicator Definition, Indicator Assignment, Indicator
            Performance Period, Indicator Result, Party Indicator Result, Time Period, Care
            Program</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Site Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Site Management - Site Selection Assistive Agent</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Research Study, Care Program, Care Program Detail, Care Program Site, Healthcare
            Facility, Healthcare Provider, Care Provider Facility Specialty, Healthcare Provider
            Specialty, Care Specialty, Assessment Envelope, OmniProcess</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Life Sciences Cloud - Site Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Site Management - Site Investigator Summarization</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Research Study, Care Program, Care Program Site, Healthcare Facility, Healthcare
            Provider, Care Provider Facility Specialty, Healthcare Provider Service,
            Accreditation,Person Employment, Healthcare Provider Specialty, Healthcare
            Practitioner Facility, Person Education, Business License, Board Certification, Party
            Publication, Account, Network Affiliation</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Manufacturing</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Price Recommendation</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Currency Type, Profile, User, Sales Agreement Product, Sales Agreement Product
            Schedule, Sales Agreement, User, Product2, Order Item,Product, Pricebook, Account,
            Opportunity Line Item</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Manufacturing</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Likelihood of Sales Agreement Renewal</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Order Item, Product,Pricebook, Account,Opportunity Line Item, Sales Agreement, Sales
            Agreement Product, Sales Agreement Product Schedule, Account Forecast, Account Forecast
            Period Metric, Account Product Forecast, Account Product Period Forecast</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Manufacturing</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Order Forecasting</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Order, OrderItem, Product2, Account, User, UserRole, AdvAccountForecastSet,
            AdvAccountForecastFact, AdvAcctForecastDimension, AdvAcctForecastDimSource,
            AdvAcctForecastSetPartner </td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Manufacturing</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Warranty Insights</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, Claim, Claim Item, Claim Coverage, Asset Product, Asset warranty,
            WarrantyTerm, codeset </td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Net Zero</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Business Travel Emissions Prediction</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Cost Center, Segment Distance (Miles), Carbon Footprint Report Date, Haul Length, Scope
            3 Emissions (tCO2e), Destination City, Source City, Traveler Base Country, Air Travel Energy
            Use ID</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Net Zero</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Predicted Carbon Emissions and Fuel Consumption by Stationary Assets</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Electricity Emissions Factor, Other Emissions Factor Set, Other Emissions Factor Set
            Item, Refrigerant Emissions Factor,Stationary Asset Energy Use, Stationary Asset
            Environmental Source</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Net Zero</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Predicted Carbon Emissions for Stationary Assets</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Electricity Emissions Factor, Other Emissions Factor Set,Other Emissions Factor Set
            Item,Refrigerant Emissions Factor,Stationary Asset Energy Use,Stationary Asset Environmental
            Source</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Net Zero</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Predictions for Carbon Emission from Supply Chain Activities</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Scope 3 Procurement Item, Procurement Emissions Factor Set Item</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Nonprofit Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Program and Benefits Summary</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Program, and context data (ProgramAndBenefitsSummary__stdctx) that contains active program benefits.
          </td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Nonprofit Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Notes Summary</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account, and context data (NotesSummary__stdctx, node PersonAccount) that contains Interaction Summaries.</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Nonprofit Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Funding Award Summary</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Funding Award, and context data (FundingAwardSummary__stdctx) that contains
            funding award requirements, indicator performance periods, indicator performance
            results, and funding disbursements. </td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Nonprofit Cloud</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Einstein Board Version of Grant Application</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Individual Application, and context data (BoardVersionOfApplication__stdctx) that
            contains application reviews and dates. </td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">GPT 4 Omni</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Order Management</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Order Management - Delay Prediction (B2B and B2C)</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Account,Orchestration Item, Orchestration Item Definition, Order, Order Member, Order
            Item, Product</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">No</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Cloud or Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e59 ">Salesforce Surveys</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e62 ">Surveys AI</td>

          <td data-label="Customer Data and Salesforce Objects Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e65 ">Survey, SurveyPage, SurveyQuestion, SurveyQuestionChoice, SurveySubject,
            SurveyVersion</td>

          <td data-label="Usage Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e68 ">N/A</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e71 ">Yes</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d188e75 ">Open AI</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Einstein and Data Usage](https://help.salesforce.com/s/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US)