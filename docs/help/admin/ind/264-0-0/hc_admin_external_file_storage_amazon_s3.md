---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26f2432df2a47ad5a38c12d25e3abae5de862b4ac86e21387a9ea10b5dce0c36
title: External File Storage with Amazon S3 for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_external_file_storage_amazon_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_external_file_storage_amazon_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5085e05f19d7898996f7cb902ef0e3fe79fb7a43d64d81415854a728a720c5f6
description: Connect Amazon Simple Storage Service (S3) to Salesforce to manage high-volume files without leaving the Salesforce platform. Healthcare organizations can access, search, stream, and attach files directly within Health Cloud to meet strict compliance and storage requirements.
products:
  - Health
release: "264"
---
# External File Storage with Amazon S3 for Health Cloud

Connect Amazon Simple Storage Service (S3) to Salesforce to manage high-volume files without leaving the Salesforce platform. Healthcare organizations can access, search, stream, and attach files directly within Health Cloud to meet strict compliance and storage requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Your choice of storage for sensitive healthcare data is a critical business decision. Ensure that Amazon S3 aligns with your internal data governance and security policies.

By integrating Amazon S3, you can enable healthcare users to:

- Store Unstructured Data: Epidemiologists and lab technicians can store genetic sequences, lab reports, and environmental recordings from various sources.
- Manage Clinical Evidence: Field investigators and care resources can upload site inspection videos, wound-care photo galleries, or physical therapy sessions to Disease Investigation or Service Appointment records.
- Link Historical Records: Utilization management nurses can locate high-resolution diagnostic images or multi-year clinical histories in Amazon S3 and link them to Prior Authorization or Care Request records.
- Streamline Assessments: Care managers can upload high-resolution scans of medication lists or clinical findings during assessments. Files route to Amazon S3 while remaining accessible within the care plan record.
- Vault Intake Documentation: Intake coordinators can manage large volumes of content documents and questionnaires from PAS, ensuring Salesforce remains lean while evidence is securely stored.
- Access Longitudinal Records: Clinicians can store and review telehealth recordings and legacy medical records for start-of-care or recurring visits.

Users can preview and stream the linked and uploaded files in the browser without needing to download them first.

To learn about accessing external data from external systems other than Amazon S3, such as Quip, Google Drive, SharePoint, or Box, see [Salesforce Files Connect](https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_connect.htm&type=5&language=en_US).

To integrate Amazon S3 with Salesforce, follow the steps in [Amazon S3 Integration Setup Workflow](https://help.salesforce.com/s/articleView?id=ind.psc_amazons3_integration_setup_workflow.htm&type=5&language=en_US).

[Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_pdf_ingestion_idp.htm&release=264.0.0&type=5 "Leverage the Document AI for Health with generative AI capabilities to automatically extract data from PDFs, such as patient health details from lab reports or disease definitions from external health authorities, and map the data to Health Cloud objects. Create custom templates for your organization’s use cases and enable batch processing for multiple files to lower administrative overhead and speed up processing times. Enhance data accuracy and minimize errors by reducing manual data entry efforts. Ensure timely and consistent data capture, and scale operations efficiently as your document volumes grow. Match each document to the right template automatically, so teams spend less time choosing templates and avoid extracting the same file more than once. Act on a single urgent document, or process a high volume of documents together. Extract files that stay in Amazon S3, without copying them into Salesforce first.") uses this setup. After Amazon S3 and file access are set up, users can select a file from an Amazon S3 folder when they create a Document Extraction Request.