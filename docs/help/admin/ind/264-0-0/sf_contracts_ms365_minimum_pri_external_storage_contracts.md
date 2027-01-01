---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36339c18b356cb9fb95c0a91355964176fc68d24b34666432d57749c9c6cb10d
title: Configure External Document Storage for Contracts Manually Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_external_storage_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_external_storage_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7219a6f6e4cad8f62d2256d8337900655c13f3e7a7f71e4409c807cc221e8f3
description: Set up a shared drive for temporarily storing documents for online editing by using Microsoft 365.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure External Document Storage for Contracts Manually Through Minimum Privilege Setup

Set up a shared drive for temporarily storing documents for online editing by using Microsoft 365.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To use a guided setup to integrate Microsoft 365 and Azure, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27545e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27545e81 ">To configure external document storage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27545e81 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter External Document, and then select **External Document Storage Configuration**.
2. Click **New**.
3. Select **Contract** as the target object.
4. Select **Contract Lifecycle Management** as the record type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note Ensure that each contract record type has a corresponding entry in External Document Storage Configuration for storing the generated contract documents by using Microsoft 365.
5. In External Document Storage Identifier, paste the drive ID that you extracted while creating a SharePoint site.
    
    See [Create a SharePoint Site Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_sharepoint.htm&release=264.0.0&type=5 "Create a SharePoint site to store document templates and contract documents. When you create a SharePoint site, use the same user details that you used for creating the Azure app. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list.")
6. In Document Path, specify the folder where you want to store the documents..
    
    For example, Contracts/ContractLifecycleManagement.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The folder structure is created inside the site that you created earlier.
7. Select the named credential that you created earlier.
    
    See [Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_named_credential.htm&release=264.0.0&type=5 "Use a Named Credential with External Document Storage Configuration to ensure all generated contract documents and templates are stored in a single, centralized Microsoft OneDrive location without requiring elevated privileges. Only an Office 365 license needs to be assigned to the integration user.").
8. Select **Microsoft OneDrive** as the storage drive type.
9. Save your changes.