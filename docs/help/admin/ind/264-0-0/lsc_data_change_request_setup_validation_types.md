---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 865b9fa911d60702728d29ff1e43de5e3a471be25f5d7e189f7e525750dc47f4
title: Set Up Data Change Request Validation Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_setup_validation_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_setup_validation_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d485a97e99ea796a7bec660921a968da12a1c4005a9b855de93400f67b336de
description: Use validation types to define the validation of data change requests for different record types. Configure each request to go through internal validation, which your organization manages, or external validation, managed by OneKey. Select the option that aligns with your organization's quality requirements.
products:
  - Life Sciences
release: "264"
---
# Set Up Data Change Request Validation Types

Use validation types to define the validation of data change requests for different record types. Configure each request to go through internal validation, which your organization manages, or external validation, managed by OneKey. Select the option that aligns with your organization's quality requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90069e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90069e66 ">To set up and configure Data Change Request features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90069e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Account Management tile.
3. In the left navigation pane, click **Data Change Request Validation Types**.
4. In the Data Change Request Validation Types page, add record types for a specific country or for all countries, and provide the validation type.
    1. Select the account type.
        
        For example, Person Account.
    2. Select the country.
    3. Select the validation type.
    4. For internal validation, turn on **Requires Approval** to restrict the creation of records, either through the related list or Search Before Create, without approval.
        
        If Requires Approval is active and an account is generated using a configured record type, only a Data Change Request record is produced. The insertion of the actual record is blocked.
        
        If Requires Approval is inactive and an account is generated using a configured record type, both the actual record and its corresponding Data Change Request record are produced.
        
        Whether Requires Approval is active or inactive, if the record type of the new record isn't configured, the new record is inserted without creating a Data Change Request record.
    5. For external validation, enter the name of the external validation system.
        
        Uses OneKey by default. If your organization uses a OneKey contract, restrict external DCR configuration (Record Types and Managed Fields) to only the regions supported by that contract. Including unsupported regions can cause access issues and prevent DCR records from being processed. In such cases, manually update the status of the DCR records for unsupported regions.
    6. To add a specific country, click **Add Country**.
        
        Adding a specific country is useful when you have different configurations for multiple countries.
5. Save your changes.
6. Similarly, set up Data Change Request validation types for the other objects as needed.

- **[External Validation Requirements for Data Change Requests](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_considerations.htm&release=264.0.0&type=5)**  
    Prevent downstream OneKey rejections and rework by making sure your setup is aligned from the start. Before enabling external validation for data change requests, make sure your data model and integration mappings meet specific requirements.