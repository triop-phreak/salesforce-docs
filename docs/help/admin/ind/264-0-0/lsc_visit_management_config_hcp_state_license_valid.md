---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d328fa9f1ff2ea7bbd42c28498efe890cd85f0cae0cf7de52bb68344ce8435
title: Configure HCP State License Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_hcp_state_license_valid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_hcp_state_license_valid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 768e720d035238a4b8a3fe5509dfe2eb3f59566ab1b226e3074997f07061d51b
description: Configure state license validation to verify that healthcare professionals (HCP) have a valid license to receive samples in a specific state.
products:
  - Life Sciences
release: "264"
---
# Configure HCP State License Validation

Configure state license validation to verify that healthcare professionals (HCP) have a valid license to receive samples in a specific state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d91843e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91843e69 ">Create and manage business license records and translate custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91843e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91843e69 ">Access the Admin Console to enable state license validation and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91843e69 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisites

- Make sure that you create Business License records with these field values:
    - **Compliance Scope**: JurisdictionState
    - **Organization (AccountId)**: The account ID of the healthcare professional.
    - **Jurisdiction State**: The state code, for example, MD for Maryland, from contact point addresses.
    - **License Number**, **Period Start**, and **Period End**.
- Make sure the Contact Point Address record and the business license are both active.
- The account ID must be present in the list of Account IDs from Contact Point Addresses.
- The business licenses must be sorted by PeriodEnd in descending order.
- The period start date must be less than or equal to the current date and the period end date must be greater than or equal to the current date.
- In the admin console settings for License Management, in State License Number Setup, make sure Override Validation Formula returns true and Evaluate license validity and show icon in visits is selected.

1. From the App Launcher, find and select **Admin Console**.
2. Select the License Management tile.
3. Enable state license validation.
    
    A license is valid if at least one record matches the account, the state code of the selected address, and the validation formula.
    
    Licenses are validated during signature capture, document ID capture, or visit submission.
4. Optional: Rename the **State** label:
    1. From **Setup**, search for and select **Custom Labels**.
    2. Locate the label for state licenses, click the label name, and click **New Local Translations/Overrides** to define a new value.
5. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).

#### See Also

- [Define State License Number Validations](https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_license_number_validations.htm&language=en_US)