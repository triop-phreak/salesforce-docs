---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780827db43d6ccb18fbc3f3fcc962dac271dab1a7770ebec6ac4795c84fce134
title: Connect an External Repository for Bulk Contract Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_external_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_external_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49dbfb09a84de979836a7c49247af0e42508331eda72a2fce6487e650825eac4
description: Connect an external document repository to Data Cloud so that bulk extraction can access your contract files without uploading them to Salesforce storage.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Connect an External Repository for Bulk Contract Extraction

Connect an external document repository to Data Cloud so that bulk extraction can access your contract files without uploading them to Salesforce storage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54558e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54558e74 ">To connect an external repository for bulk extraction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54558e74 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access credentials to
                the external repository</p>
            </td>

          </tr>
        </tbody>
      </table>

- Make sure that Data Cloud is provisioned in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Creating the unstructured data lake object (UDLO and UDMO) in Data Cloud doesn’t require you to Enable Semantic Search with System Defaults. For Amazon S3 and Google Cloud Storage (GCS), the source file downloads automatically and is available when you review the extraction result. For other connector types, you need to download the source from the external system and attach it to complete review. Confirm source-file behavior for your connector.

1. From Setup, in the Quick Find box, enter Data Cloud, and then select **Data Cloud Setup**.
2. Click **Other Connectors**.
3. Click **New** to create a connector for your repository type.
    
    The supported repository types are SharePoint, Google Drive, Amazon S3, Azure Blob Storage, and Google Cloud Storage. For connector-specific setup steps, open the topic in see also that matches your repository type.
4. Enter the authentication details, and test the connection.
5. Create an unstructured data lake object (UDLO) to reference your contract documents in your external repository.
    
    The exact steps depend on your repository and connector. Open the topic in see also that matches your repository type. Your external repository connects, and Data Cloud ingests the contract documents. You can now create a bulk extraction configuration.

#### See Also

- [Amazon S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html)
- [Google Cloud Storage Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector.html)
- [Google Drive Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googledrive-connector.html)
- [Microsoft SharePoint Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftsharepoint-connector.html)
- [Microsoft Azure Blob Storage Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureblob-connector.html)