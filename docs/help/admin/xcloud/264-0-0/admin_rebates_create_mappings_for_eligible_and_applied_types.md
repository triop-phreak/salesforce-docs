---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a94c6a09dfcb8bbc10e897ae5b0d83d17650012e49fbc7df023bb6582929770e
title: Create Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_create_mappings_for_eligible_and_applied_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_create_mappings_for_eligible_and_applied_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5a68906992e9380aee798ca72815555ec4fd594b4809beac650e76ba166d1b2
description: Admins define mappings by retrieving, editing, and deploying XML component files through the metadata API.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Field Mappings

Admins define mappings by retrieving, editing, and deploying XML component files through the metadata API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5705e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5705e63 ">To create field mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5705e63 ">
              <ul>
                <li>Rebate Management Admin permission set</li>

                <li>System Administrator profile</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Retrieve Configuration Data: Use a retrieve() API call to download the current `ObjectHierarchyRelationship` configuration.
2. Define the Mapping File: Create a `.txt` file with the suffix `.ObjectHierarchyRelationship.settings` and store it in a folder named `ObjectHierarchyRelationship`.
3. Map Target Object to Transaction Journal: Define how fields from your sales record populate the Transaction Journal.
    
    Example Mapping (Contract to Transaction Journal):
    
    ```xml
    <ObjectHierarchyRelationship xmlns="http://soap.sforce.com/2006/04/metadata">
       <parentObjectMapping>
          <inputObject>Contract</inputObject>
          <outputObject>TransactionJournal</outputObject>
          <mappingFields>
            <inputField>AccountId</inputField>
            <outputField>MemberId</outputField>
          </mappingFields>
       </parentObjectMapping>
       <usageType>EligibleProgramRebateType</usageType>
    </ObjectHierarchyRelationship>
    ```
4. Map Transaction Journal to Aggregate Object: Ensure fields like Amount and Quantity flow from the journal to the aggregate records used for payout calculations.
    
    Ensure the <usageType> is always set to EligibleProgramRebateType.
5. Prepare the Manifest: Create a `package.xml` file in the same folder to define the metadata type and API version.
6. Deploy: Use a deploy() API call to move the new mappings into your org.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example Example

**Quote Eligibility Mapping**

If a Salesforce admin maps the **Quote Line Item Quantity** to the **Transaction Journal Quantity**, the rebate engine can evaluate specific criteria, such as a rule requiring a quantity greater than 4. For instance, if an account manager adds 6 units to a Quote, the mapping allows the engine to recognize the quantity, match the criteria, and display the corresponding rebate in the **Eligible** tab.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/rebate_objecthierarchyrelationshipsettings_metadata_api.htm)