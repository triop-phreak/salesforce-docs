---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de30c4cfccb6c038632665db69a3f302283c1e51a3ed14ddb8a38dc088d02dd1
title: Review and Activate a Validation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_procedure_review_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_procedure_review_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1640c2ec1319bcf8335e37461c6ad3ec11656e346f8af426d8cc817bc9f2a08
description: The control manager can review a validation procedure configuration to confirm that it meets business needs and update the status to Active.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Review and Activate a Validation Procedure

The control manager can review a validation procedure configuration to confirm that it meets business needs and update the status to Active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6162e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6162e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6162e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a validation procedure that you created, in the Validation Procedure Versions section, click the name of the procedure version.
2. Review the procedure configuration.
3. Click **Activate**.
    
    The status of the validation procedure changes to Active, and the Effective From date changes to the date and time the Activate button was clicked.

Your Salesforce Developer or IT admin uses the invocable action or connect API in your organization's processes to invoke the validation procedure and evaluate the compliance.

When a compliance control uses a context ID, the validation procedure can be invoked using Apex or flows.