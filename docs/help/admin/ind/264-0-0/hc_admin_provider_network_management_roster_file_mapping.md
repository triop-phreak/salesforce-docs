---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1823da7505fc94dc344523027baed546e18ebd8d98c6cd2c58e3635c2f32aa03
title: Set Up Roster File Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_roster_file_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_roster_file_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0774a66bfb55be3c72aee42efc67ae65898c5eb89bf13623411fac7654e73273
description: Streamline how you manage diverse provider roster files with Roster File Mapping by using Data Processing Engine (DPE) on Data 360. Easily integrate and update unstructured data submitted by providers in CSV format, improving accuracy, efficiency, and accessibility. Save manual effort and time on large files by using generative AI to map data automatically. Process and harmonize data directly to Health Cloud objects in real time to accelerate updates. Use the scalable architecture and a comprehensive data view to boost operational efficiency.
products:
  - Health
release: "264"
---
# Set Up Roster File Mapping

Streamline how you manage diverse provider roster files with Roster File Mapping by using Data Processing Engine (DPE) on Data 360. Easily integrate and update unstructured data submitted by providers in CSV format, improving accuracy, efficiency, and accessibility. Save manual effort and time on large files by using generative AI to map data automatically. Process and harmonize data directly to Health Cloud objects in real time to accelerate updates. Use the scalable architecture and a comprehensive data view to boost operational efficiency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with
              the Health Cloud Provider Network Management and Genie Data Platform Starter add-on
              licenses</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To use Data Processing Engine (DPE) on Data 360, you must have the Data Cloud Starter license.

Roster File Mapping simplifies the process of managing extensive data such as multiple providers and locations, handles necessary data transformations, and updates the data in the Provider Network Management (PNM) data model, ultimately improving operational efficiency.

- **[Enable Roster File Mapping](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_enable_roster_file_mapping.htm&release=264.0.0&type=5)**  
    Enable your users to streamline the roster file mapping process and keep their data up to date in the Provider Network Management data model. Follow the guided setup on the Provider Network Management Settings page for a smooth and error-free implementation.
- **[Accelerate Roster Mapping with Canonical DLO Template and GenAI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_canonical_data_field_mapping.htm&release=264.0.0&type=5)**  
    Simplify and standardize the processing of provider roster files by using a Canonical Data Lake Object (DLO) Template. Use Generative AI to automatically map roster fields to this template, replacing manual configuration with smart, AI-driven suggestions. Transform incoming data into a unified format, ensuring seamless mapping, transformation, and ingestion into the Provider Network Management (PNM) data model.
- **[Sample Apex Trigger to Create Case Related Records for Roster File Mapping Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_sample_apex_trigger_for_roster_file_mapping.htm&release=264.0.0&type=5)**  
    Use a sample Apex trigger to create case-related files from content documents linked to cases that have a Roster record type.
- **[Set Up Email-to-Case for Roster File Mapping](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_email_to_case_for_roster_file_mapping.htm&release=264.0.0&type=5)**  
    Set up Email-to-Case to efficiently manage provider data. When a provider emails a payer with a roster file that contains information about providers that must be added or updated in the payer network’s database, Salesforce automatically creates a case with the attached file, ensuring the information is ready for processing.
- **[Add Routing Addresses for Email-to-Case](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_routing_addresses_for_email_to_case.htm&release=264.0.0&type=5)**  
    Set and configure routing addresses to redirect case submissions to your organization's email services address. A case is created when the email address you specify is listed in the To, CC, or BCC fields of an email from a provider.
- **[Experience Cloud Site for Roster File Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_provider_portal.htm&release=264.0.0&type=5)**  
    Enhance operational efficiency and data accuracy by creating an Experience Cloud site for healthcare providers to submit roster files. Configure Flexcards and Omnistudio components to automate the submission process, helping providers to securely upload their files for immediate processing. After the file upload, a case is automatically created in the payer org. Providers can track the status of file submissions and view detailed case information, ensuring transparent and efficient collaboration.
- **[Upload Provider Roster Data Files from Cases](https://help.salesforce.com/s/articleView?id=ind.hc_provider_network_management_process_roster_data_of_the_case_related_files.htm&release=264.0.0&type=5)**  
    Upload provider roster data that you receive via cases in the form of Case-Related Files to the Provider Network Management data model.