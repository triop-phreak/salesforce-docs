---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da0e4d6c3017d756ca324bb7fed7e9a3d887598417c088928901401352ef0091
title: Financial Assistance Program Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_set_up_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eca4202d9b82c5e57dc7de0c5af972dbe9aabde19b223377f0fa28006418435e
description: Enable your patient service reps to apply for financial assistance programs on behalf of enrollees by using Salesforce flows. Understand how these flows work together, the key steps in enrollment for an assistance program, and the prerequisites before making any customizations.
products:
  - Life Sciences
release: "264"
---
# Financial Assistance Program Flows

Enable your patient service reps to apply for financial assistance programs on behalf of enrollees by using Salesforce flows. Understand how these flows work together, the key steps in enrollment for an assistance program, and the prerequisites before making any customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Patient service reps can apply for a financial assistance program through a care program enrollee record page. If the application is rejected, they can file an appeal against the same application. Salesforce automation takes care of checking the patient eligibility, verifying the insurance type, verifying the patient's benefits status, calculating and assigning benefits, and finally disbursing the benefits for the relevant application or appeal.

For appeals, Salesforce automation checks the appeal status and takes the necessary action accordingly. Tailor these flows to adjust the timeout for filing an appeal.

- **[Financial Assistance Program Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_flows.htm&release=264.0.0&type=5)**  
    Salesforce ships flows that you can use to automate various tasks within the Financial Assistance Program. You can customize the flows to run patient assistance programs according to your requirements.
- **[Clone and Activate the Financial Assistance Program Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_process_application_form_flow.htm&release=264.0.0&type=5)**  
    Streamline the process for applying for a financial assistance program and filing an appeal by cloning and activating the Process Application for Financial Assistance Program, and Update the Check Appeal Status and Take Action flows. Simply clone the default flows and activate it.
- **[Customize the Appeal Timeout](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_appeal_timeout.htm&release=264.0.0&type=5)**  
    Every appeal against the rejection of a financial assistance program application gets timed out if there’s no action taken on it. Enable your patient service reps to customize the appeal timeout by updating flows and Integration Procedures.