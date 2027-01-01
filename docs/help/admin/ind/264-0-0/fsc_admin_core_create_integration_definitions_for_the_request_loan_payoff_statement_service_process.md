---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42f0a9ce5c7c0baefb7f1207f5d38cb685b26082d454a26a1ff38bb041e6b785
title: Create an Integration Definition for the Request Loan Payoff Statement Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_request_loan_payoff_statement_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0de66e0924d6292dfdbe46c09eb89d6a18a2c9f1992a7d9fd80d83faa349d146
description: The Request Loan Payoff Statement service process uses the fscserviceprocess.RequestLoanPayoffStatementIntegPrvd integration definition. It calls the API to submit the client’s loan payoff statement request to the loan management system. Use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Request Loan Payoff Statement Service Process

The Request Loan Payoff Statement service process uses the fscserviceprocess.RequestLoanPayoffStatementIntegPrvd integration definition. It calls the API to submit the client’s loan payoff statement request to the loan management system. Use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d307104e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d307104e58 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d307104e58 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSC\_RequestLoanPayoffStatement as the name and developer name of the definition.
5. Find and select the `fscserviceprocess.RequestLoanPayoffStatementIntegPrvd` Apex class.
6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=data.consumption_framework_integration_definitions.htm&language=en_US)