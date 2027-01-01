---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c804b143dc6949e512f25500f2d65f1b2c0f95198e1962fc7fd0ee24c34e40ec
title: Format Gift Acknowledgments, Receipts, Donor Reports by Using Templates in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_format_gift_acknowledgments_and_receipts_with_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_format_gift_acknowledgments_and_receipts_with_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3131b6a215412733726cc3ffe3299b920c5de06b71e4151e3abba38e618b463b
description: Salesforce provides sample templates for batch gift acknowledgments and single donation tax receipts. These samples are a starting point for customizing templates for your organization.
products:
  - Education Cloud
release: "264"
---
# Format Gift Acknowledgments, Receipts, Donor Reports by Using Templates in Education

Salesforce provides sample templates for batch gift acknowledgments and single donation tax receipts. These samples are a starting point for customizing templates for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135164e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d135164e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d135164e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135164e88">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135164e91">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135164e88 ">To download and customize templates:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d135164e91 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Download these templates as .docx files and customize them for your organization:

- [Acknowledgment Receipt Template](https://docs.google.com/document/d/1IaWCmwg65t46tZe7eIdUueFZajV7rume05mg4XU-YPs/edit?usp=drive_link)
- [Donor Tax Summary Receipt Template](https://docs.google.com/document/d/1zvnmOinpFWpTtM5LAXybEkokoohvXfcsTO-Oee0A2YQ/edit?usp=drive_link)

Customize these aspects of the templates:

- Logo
- All currency symbols
- Tax year (for the Donor Tax Summary Receipt template)
- Complimentary close
- Organizational signature block

For organizations that accept multiple currencies, create templates for each currency that you accept. When you generate the batch, you can filter the batch for the currency that's used in the template. If you have a custom field on the Gift Transaction object for currency type, you can add that field to the template so that the correct currency for each gift is printed on the acknowledgment.

Include all the Gift Transaction fields that hold the data that you want to include in the acknowledgment letter in the template. Acknowledgment generation supports these fields.

Account ("Donor") object

- BillingCity, BillingCountry, BillingPostalCode, BillingState, BillingStreet
- FirstName
- LastName
- Name
- PersonMailingCity, PersonMailingCountry, PersonMailingPostalCode, PersonMailingState, PersonMailingStreet, PersonMailingTitle
- Salutation

Gift Commitment object (Multiple gift commitments can be related to a donor.)

- EffectiveStartDate
- EffectiveTransactionPeriod
- ExpectedEndDate
- ExpectedTotalCmtAmount
- CampaignName

Gift Transaction object (Multiple gift transactions can be related to a Donor and a Gift Commitment.)

- CampaignName
- CheckDate
- CurrentAmount
- DonorCoverAmount
- GiftType
- Id
- IsPaid
- NonTaxDeductibleAmount
- PaymentIdentifier
- PaymentMethod
- Status
- TransactionDate
- TransactionDueDate
- +1 standard or custom field of your choice (in batch acknowledgments only)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note To include a Gift Transaction custom field, make sure it's added to the Transactions section of the template in camel case (styled as camelCase) format.

Gift Transaction Designation object (Multiple gift designations can be related to a gift transaction.)

- Amount
- Name

Gift Tribute object (Multiple gift tributes can be related to a Gift Commitment or Gift Transaction.)

- HonoreeName
- NotificationChannel
- NotificationContactName
- NotificationDate
- NotificationStatus

Aggregate Fields

- TotalAllTransactions — Aggregated at the donor level
- TotalNonCommitmentTransactions — Aggregated at the donor level
- TotalCommitmentTransactions — Aggregated at the donor level
- TransactionTotal — Aggregated at the transaction or commitment level

To customize the donor report, from Settings, search for and select Report Types and copy and edit the Fundraising Acknowledged Donors custom report type.

SEE ALSO

- [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleview?id=platform.security_sharing_owd_about.htm&type=5)
- [Configure an Accounting Set for Fundraising](https://help.salesforce.com/s/articleview?id=sfdo.asl_configure_an_accounting_set_for_fundraising.htm)
- [Data Processing Engine (DPE)](https://help.salesforce.com/s/articleview?id=ind.dpe_intro.htm)
- [Run Data Processing Engine Definitions](https://help.salesforce.com/s/articleview?id=ind.dpe_run_definitions.htm)
- [Use a Schedule-Triggered Flow to Run a Data Processing Engine Definition](https://help.salesforce.com/s/articleview?id=ind.fsc_admin_run_dpe_schedule_triggered_flow.htm&type=5)
- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleview?id=ind.dpe_run.htm)
- [Get Started with Accounting Subledger](https://help.salesforce.com/s/articleview?id=sfdo.asl_get_started.htm)
- [Plan Your Accounting Subledger Implementation](https://help.salesforce.com/s/articleview?id=sfdo.asl_plan_implementation.htm)
- [Configure an Accounting Set for Fundraising](https://help.salesforce.com/s/articleview?id=sfdo.asl_configure_an_accounting_set_for_fundraising.htm)
- [Get Started Using Data Cloud](https://help.salesforce.com/s/articleview?id=data.c360_a_product_considerations.htm&type=5)
- [Set up the Salesforce CRM Connection](https://help.salesforce.com/s/articleview?id=data.c360_a_set_up_crm_connection.htm&type=5)
- [Install Standard Data Bundles Powered by Data Kits](https://help.salesforce.com/s/articleview?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&type=5)
- [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleview?id=data.c360_a_create_crm_data_stream.htm)
- [Data Kits](https://help.salesforce.com/s/articleview?id=data.c360_a_data_package_kits.htm&type=5)
- [Batch Management Workflow](https://help.salesforce.com/s/articleview?id=ind.concept_workflow.htm&type=5)
- [Fundraising Flows](https://help.salesforce.com/s/articleView?id=sfdo.npc_fr_flows.htm&language=en_US)
- [Automate Gift Operation Processes](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_automate_gift_operation_processes.htm&release=264.0.0&type=5 "For Fundraising, Salesforce provides flows, invocable actions, and Lightning web components that are tailored to meet specific business needs.")
- [Omnistudio Document Generation Document Templates](https://help.salesforce.com/s/articleview?id=ind.doc_gen_foundation_document_templates_392430.htm)
- [Salesforce Sandbox Preview Instructions](https://help.salesforce.com/s/articleview?id=000391927&type=1)