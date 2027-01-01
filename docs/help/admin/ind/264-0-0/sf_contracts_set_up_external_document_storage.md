---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 871525f488f1ce035f0ef94adaf7c0a53962b9ebf223d280969595410d12a7c1
title: Set Up External Document Storage for Salesforce Contracts Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_external_document_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_external_document_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245e06ad43a3f8d1e80978c6feadcf60cb3dd750fa15446bcc827532cdb1105c
description: Set up external document storage for Salesforce contract records and templates, which is used for online editing in Microsoft 365. Specify the target object and record type to determine which records use external storage. Doing this ensures proper organization and access to the documents. A target object and record type combination must be unique and can’t be repeated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up External Document Storage for Salesforce Contracts Using Guided Setup

Set up external document storage for Salesforce contract records and templates, which is used for online editing in Microsoft 365. Specify the target object and record type to determine which records use external storage. Doing this ensures proper organization and access to the documents. A target object and record type combination must be unique and can’t be repeated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37599e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37599e67 ">To access the Microsoft 365 and Azure Integration guided setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37599e67 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note When you use external document storage with Microsoft 365 and a minimum-privilege access model, only the docgen designer who creates a Microsoft 365 document can edit the document by default. To enable shared editing when multiple designers work in the same org, create a dedicated folder in Microsoft SharePoint, grant access to the required designers, and configure a separate external document storage configuration in Salesforce that points to this folder. Thus, preserving the minimum-privilege security model while supporting collaboration.

1. In the guided setup, click **Set Up External Document Storage** to expand the step.
    
    ![Configuring external document storage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_configure_external_document_storage.png)
2. Select a target object, and then select a corresponding record type.
3. In the Document Path field, enter the storage path starting from the root directory (for example, salesforce/contracts). If the field is left blank, the root directory is considered as the storage path.
4. Click **Add** and save your changes.