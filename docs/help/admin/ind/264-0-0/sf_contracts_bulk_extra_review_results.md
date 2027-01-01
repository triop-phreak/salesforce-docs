---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 545376a9d4dae02f835f14485390ab710329202eea627c6a3a89f9a2564a763a
title: Verify Bulk Extraction Results and Create a Contract Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_review_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_review_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589b444c2e00c3901295eb8fa1ff54930a8ed74844d2cebfe61248d7a5602869
description: Before creating contract records, validate the extracted data, such as contract details and clauses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Verify Bulk Extraction Results and Create a Contract Record

Before creating contract records, validate the extracted data, such as contract details and clauses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59370e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59370e72 ">To review bulk extraction results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59370e72 ">
              <p>CLM Admin User</p>
              <p>OR</p>
              <p>CLM Runtime User</p>
              <p>AND</p>
              <p>Contracts AI
                User</p>
              <p>AND</p>
              <p>DocGen User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open Contract Extraction Results.
2. Select **Bulk Contract Extraction Results**, and wait for the status of the contract to change to Review Not Started.
3. Review the extracted contract field values.
    
    The extracted contract data appears in a layout that’s consistent with the record type in the associated extraction template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note If a field included in the extraction template doesn’t appear in the extraction results, confirm that you have the appropriate field-level security in your user profile or permission set. Missing fields are typically due to access restrictions, not the extraction model.
    
    1. In the contract extraction results, click any record that you want to open.
    2. On the Extracted Contract Fields tab, view the extracted values corresponding to a field.
    3. Select the corresponding check to select a value.
    4. If necessary, modify the extracted contract field values.
        
        For example, update the contract term and the contract start date.
    5. Make sure that all the required contract fields are populated
    6. Save your changes.
4. Review the extracted clause content.
    1. Click the **Extracted Contract Clauses** tab.
    2. On the Extracted Contract Clauses tab, view the extracted clauses by clicking the ![Preview icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_previewicon.png) icon.
    3. Use the dropdown actions to edit or delete the extracted clause.
    4. If you’re satisfied with the extracted clause content and don’t want to make changes, click the pencil icon, and select **Review Status**.
5. After you validate the extracted content, you can create a Salesforce contract record with the extracted data. See [Create a Contract Record](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record.htm&type=5&language=en_US).
6. Click **Close**.

#### See Also

- [Redraft Extracted Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_redraft_extracted_clause.htm&type=5&language=en_US)
- [Limitations of Field Values Extraction Using Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_extracted_contract_fields_to_salesforce.htm&type=5&language=en_US)