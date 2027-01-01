---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b07fae6749f2fff43d082383522607551d53a6a5128112cfff71ee9eb72e1eff
title: Configure External Document Storage for Document Templates Manually Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_external_doc_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_external_doc_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f24b713bd4f13193ffe5899ebb79369bacf7f79490f75c509676523d7abc03dd
description: To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure External Document Storage for Document Templates Manually Through Minimum Privilege Setup

To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13690e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13690e81 ">To configure external document storage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13690e81 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note When you use external document storage with Microsoft 365 and a minimum-privilege access model, only the docgen designer who creates a Microsoft 365 document can edit the document by default. To enable shared editing when multiple designers work in the same org, create a dedicated folder in Microsoft SharePoint, grant access to the required designers, and configure a separate external document storage configuration in Salesforce that points to this folder. Thus, preserving the minimum-privilege security model while supporting collaboration.

1. From Setup, in the Quick Find box, enter External Document, and then select **External Document Storage Configuration**.
2. Click **New**.
3. Select **Document Templates** as the target object.
4. For record type, select **All**.
5. In Enter Document Storage Identifier, paste the drive ID that you extracted while creating a SharePoint .
6. In Document Path, specify the path of the folder where you want to store the documents.
    
    For example, DocumentTemplates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The folder structure is created inside the SharePoint site that you created earlier.
7. Select the named credential that you created earlier.
    
    See [Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_named_credential.htm&release=264.0.0&type=5 "Use a Named Credential with External Document Storage Configuration to ensure all generated contract documents and templates are stored in a single, centralized Microsoft OneDrive location without requiring elevated privileges. Only an Office 365 license needs to be assigned to the integration user.").
8. Select **Microsoft OneDrive** as the storage drive type.
9. Save your changes.