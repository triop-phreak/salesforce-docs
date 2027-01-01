---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa55cdc90d87fe243ef40a59552b1edc0ec82c59c41bd5b171d82bcc6ae4ec0
title: Grant Dataspace, File, and Contract Object Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_grant_dataspace_file_and_contract_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_grant_dataspace_file_and_contract_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cde95d0ae548402b65a8d4236fcae523bc5428cdb5f9d354856a795acfe826f6
description: Update permission sets to allow users to access contract data in the default dataspace, query non-vetoed contract documents using Fileforce, and read CLM contract entities. These permissions are required to ingest, index, and search contract files in Data Cloud for contract search.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Grant Dataspace, File, and Contract Object Access

Update permission sets to allow users to access contract data in the default dataspace, query non-vetoed contract documents using Fileforce, and read CLM contract entities. These permissions are required to ingest, index, and search contract files in Data Cloud for contract search.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note These configurations apply to both Data Kit deployment and manual setup for Contract Search. The steps are largely the same in both approaches, with minor differences such as tagging for Data Lake Objects (DLOs) and Data Model Objects (DMOs) has been called out where applicable. See [Set Up Contract Search By Using Prebuilt Data Kit](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_overview.htm&release=264.0.0&type=5 "Use a home or companion org architecture for centralized search, and deploy all required components in a single click with the prebuilt Contract Document data kit.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39927e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39927e79 ">To grant access for dataspace, file, and contract object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39927e79 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US)
- [Associate a Permission Set with a Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&type=5&language=en_US)

## Assign Dataspace Access to Data Cloud Architect, and One Users

1. To configure Home orgs.
    1. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**.
    2. Select the **Data Cloud Architect** permission set.
    3. In the Apps section, select **Data Cloud Data Space Management**.
    4. Select **Edit**.
    5. Select the required dataspaces.
    6. Save your changes.
    7. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**.
    8. Select the **Data Cloud User** permission set.
    9. In the Apps section, select **Data Cloud Data Space Management**.
    10. Select **Edit**.
    11. Select the required dataspaces.
    12. Save your changes.
2. To configure Companion orgs.
    
    For information on Companion orgs, see [Data Cloud One](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_cloud_one.htm&type=5).
    
    1. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**.
    2. Select the **Data Cloud One** permission set.
    3. In the Apps section, select **Data Cloud Data Space Management**.
    4. Select **Edit**.
    5. Select the required dataspaces.
    6. Save your changes.

## Enable File Access for Contract Documents

1. Return to **Permission Sets**, and select **Data Cloud Salesforce Connector**.
2. In the Apps section, select **App Permissions**.
3. Select **Edit**.
4. Under **Content**, select **Query Non Vetoed Files**.
5. Save your changes.

## Allow Data Cloud to Read Contract Objects

1. In the same **Data Cloud Salesforce Connector** permission set, go to **System Permissions**.
2. Select **Edit**.
3. Select the following permissions:
    1. Allows users to generate contract documents and execute contract lifecycles
    2. Allows users to generate contract documents and manage contract lifecycles in Digital Experience Partner sites
    3. Allows admin users to monitor and manage contract lifecycles
4. Save your changes.

## Grant Object-Level Access to Contracts

1. In the same **Data Cloud Salesforce Connector** permission set, go to the **Object Settings** section.
2. Select **Contracts**.
3. Verify that the **Read** and **View All Records** checkboxes are selected. If not, select **Edit** and enable the checkboxes.
4. Save your changes.