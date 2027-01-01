---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed35ace048991e7d01f3920ddddc31e589b3a05a783921b0c69bcdd7ca411163
title: Set Up Document AI for Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_set_up_pdf_ingestion_idp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_set_up_pdf_ingestion_idp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be7371d4825d0d3dc57f90f6191f13bcb16d48939874b9c2644e88a24525a7c4
description: Enable users to automate data extraction from PDFs and map the data directly to Health Cloud objects. Give users faster, more accurate extraction, including automatic template matching and the option to process one document or many.
products:
  - Health
release: "264"
---
# Set Up Document AI for Health

Enable users to automate data extraction from PDFs and map the data directly to Health Cloud objects. Give users faster, more accurate extraction, including automatic template matching and the option to process one document or many.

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
                <strong>Unlimited</strong> Editions with Agentforce for Health Cloud add-on license.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57920e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57920e65 ">To set up Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57920e65 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Disease Surveillance
                permission set</p>
              <p>AND</p>
              <p>Data Cloud Architect permission set</p>
              <p>AND</p>
              <p>Document AI for Health permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Einstein Generative AI, Einstein for Health Cloud, and Disease Surveillance are already on. This task turns on Data Cloud, Context Service, and Document AI for Health.

1. From Setup, in the Quick Find box, enter Public Health Settings, and then select **Public Health Settings**.
2. Under Set Up Document AI for Health, for **Enable Data Cloud**, click **Go to Setup**, and turn on Data Cloud.
    
    Data Cloud stores the data that Document AI uses during extraction. Skip this step if Data Cloud is already on. When Data Cloud is on, return to Public Health Settings.
3. For **Enable Context Service**, click **Go to Setup**, and turn on Context Service.
    
    Context Service transforms the extracted values so they can map to Health Cloud objects. When Context Service is on, return to Public Health Settings.
4. For **Assign Context Service User Permissions**, click **Assign Permissions**, and assign the Context Service permissions.
    
    Users need these permissions to create and manage context definitions.
5. For **Enable Document AI for Health**, click **Go to Setup**.
    
    The Document AI for Health page opens.
6. Turn on **Document AI for Health**.
    
    Users can then extract the content of one PDF and map it to Health Cloud objects and fields.
7. Turn on **Auto-Identify Templates**.
    
    Auto-Identify Templates compares one document with the active extraction templates and selects the matching template. It applies only to files processed after you turn it on. Document extraction requests that already exist stay as they are.
8. Next to **Auto-Identify Templates**, choose a folder where files are stored temporarily.
    
    Document AI holds the file in this folder while it identifies the template. This folder is not the folder where users upload files for Batch Document AI.
9. Return to the guided setup. For **Assign Document AI User Permissions**, click **Assign Permissions**, and assign the Document AI permissions.
    
    Users who extract documents need the Data Cloud User, Document AI, Prompt Template User, Context Service Runtime, and Health Cloud Foundation permission sets.

One-document extraction is ready after these steps. To extract many documents, continue with [Batch Document AI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_batch_processing.htm&release=264.0.0&type=5 "Extract data from multiple files simultaneously to scale high-volume document processing. Batch processing minimizes manual data entry, speeds up review times, and makes sure teams have quick access to essential case information. Clear high-volume intake without extracting the same file more than once, and keep investigations moving while source files stay in the folders your organization already uses."): turn on Batch Document AI for Health, create a batch template, and schedule the job.