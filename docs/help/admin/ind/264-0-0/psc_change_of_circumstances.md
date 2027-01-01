---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abcd94a0375b1b7354ff9a6a766b83a3d6bf1f8fa01456ce6f118a4cad5742bd
title: Set Up the Change of Circumstances Application Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_change_of_circumstances.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_change_of_circumstances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f49143d96657a69a1b78f756b474be3d75ee67b159ac01b1a6a69fe756f0a2c
description: Set up a guided flow on your Experience Cloud site that constituents can use to report changes of circumstance that affect benefit or service eligibility. Review the changes in an individual application record, and adjust the services or benefits assigned to constituents as necessary.
products:
  - Public Sector
release: "264"
---
# Set Up the Change of Circumstances Application Flow

Set up a guided flow on your Experience Cloud site that constituents can use to report changes of circumstance that affect benefit or service eligibility. Review the changes in an individual application record, and adjust the services or benefits assigned to constituents as necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

After you assign benefits to constituents, a change in their personal, household, or financial circumstances may affect the benefits they’re eligible to receive. For example, a loss of income may entitle a constituent to increased benefits.

To simplify how constituents report a change of circumstances and ensure that you capture the details of the change, set up the change of circumstances guided application flow on your Experience Cloud site. Constituents use the flow to:

- Find and select the changes that they need to report.
- View the details that they previously provided.
- Update personal, household, and financial details.
- Upload supporting documents.
- Confirm and submit their changes.

The flow creates an individual application that captures the details of the change of circumstances. A caseworker reviews the application, determines whether the changes affect benefit or service eligibility, and adjusts benefits or services assigned

The change of circumstances application flow uses Omnistudio and Discovery Framework components. Before you set up the flow, make sure that you’ve set up benefit application intake using Discovery Framework. Then, customize the components in the change of circumstances flow for your benefit programs, and activate them.

Although the change of circumstances flow is designed for benefit management, you can also customize it for other types of applications. For example, a business owner can report a change of address when their establishment moves to a new location, and a public reviewer can review the application to determine whether the owner needs new licenses and permits. .

- **[Change of Circumstances Flow Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_change_of_circumstances_flow_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up the change of circumstances application guided flow in Public Sector, complete the prerequisites.
- **[Create an Apex Class to Identify Incomes of Removed Household Members](https://help.salesforce.com/s/articleView?id=ind.psc_create_TransformIncomeRecords_class.htm&release=264.0.0&type=5)**  
    When recertifying for a benefit or reporting a change of circumstances, if constituents remove members from their household, the incomes of the removed members must be omitted from the household income. The TransformIncomeRecords Apex class finds and flags the incomes of removed members in the household income details that the applicant previously declared. The UpdateHouseholdIncomeList Integration Procedure calls the Apex class and uses the flags to create a list of incomes of existing members and a list of incomes of removed members. The guided flow shows the two lists to the applicant so that they can review the information.
- **[Activate the Change of Circumstances Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.psc_activate_change_of_circumstances_integration_procedure.htm&release=264.0.0&type=5)**  
    Activate the Integration Procedure that the change of circumstances Omniscript uses when an incomplete application is returned to a constituent. Then, activate the Integration Procedures that the change of circumstances flow uses to add, fetch, or update information.
- **[Activate the Change of Circumstances Flow Omniscripts](https://help.salesforce.com/s/articleView?id=ind.psc_activate_change_of_circumstances_omniscripts.htm&release=264.0.0&type=5)**  
    Activate the Omniscripts that constituents use to report a change of circumstances.