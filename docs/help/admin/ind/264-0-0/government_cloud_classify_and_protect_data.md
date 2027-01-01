---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaf9787f5f4137287159f8fe355ccb966a0afdfabbb6b42fb741d7c7f349ec3c
title: Classify and Protect Data in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_classify_and_protect_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_classify_and_protect_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8710c2f42394f3c5a27cf0a438bbde5ebb48e43f2216efe02fecbc7aa92d575e
description: Configure data classification settings, enable field change tracking, and implement advanced data protections in your Salesforce Government Cloud Plus org. These procedures walk you through tagging fields by sensitivity and compliance category, enabling Field History Tracking, and reviewing Salesforce Shield.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Classify and Protect Data in Government Cloud

Configure data classification settings, enable field change tracking, and implement advanced data protections in your Salesforce Government Cloud Plus org. These procedures walk you through tagging fields by sensitivity and compliance category, enabling Field History Tracking, and reviewing Salesforce Shield.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Version</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Last Updated</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1544e95">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">To configure data classification settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">To enable field history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">To manage data classification metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1544e95 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Configure Data Classification Settings
    1. Set org-wide sensitivity defaults
        
        1. From Setup, in the Quick Find box, enter Data Classification Settings, then select **Data Classification Settings**.
        2. Select or deselect **Use default data sensitivity level**. When enabled, fields with preset sensitivity values (such as the email field, which defaults to Confidential) display those values in the UI.
    2. Assign classification values to individual fields
        
        1. From Setup, select **Object Manager**, then select the object you want to configure.
        2. Select **Fields & Relationships** from the sidebar, then select the field you want to classify and click **Edit**.
        3. From the dropdown lists, select the appropriate values for each metadata field:
            - **Data Sensitivity Level**: Public, Internal, Confidential, or Restricted
            - **Compliance Categorization**: PII, PHI, HIPAA, GDPR, PCI, or other applicable framework
            - **Data Owner**: The user or group responsible for governing this data set
        4. Click **Save**.
        5. Repeat for each field that contains sensitive or regulated data across all relevant objects.
2. Enable Field History Tracking
    
    To track changes to specific fields on a Salesforce object:
    
    1. From Setup, in the Quick Find box, enter Field History Tracking, then select **Field History Tracking**.
    2. Click **View** for the object whose fields you want to track.
    3. Select **Enable \[Object Name\] History**.
    4. Choose the fields to track and what to capture:
        
        - To capture both old and new values on change: select those fields under **Track old and new values**.
        - To capture only that a change occurred (for multi-select picklists and large text fields): select those fields under **Track changes only**.
    5. Click **Save**.
        
        Salesforce begins tracking history from the moment you save. Historical data prior to enabling tracking is not retroactively captured.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)
    
    Note Field History Tracking is limited to 20 fields per object. For tracking up to 60 fields per object with long-term, customer-controlled retention, contact your Salesforce Account Executive about Salesforce Shield's Field Audit Trail.
3. Enable Salesforce Shield
    
    Salesforce Shield is a licensed add-on that provides three advanced data governance capabilities:
    
     
    | Capability | What It Does |
    | --- | --- |
    | Shield Platform Encryption | Encrypts data at rest (fields, files) using AES 256-bit encryption while preserving search and validation functionality. Customers manage their own encryption key material. |
    | Field Audit Trail | Extends field tracking to 60 fields per object with customer-controlled, indefinite data retention—enabling long-term forensic auditability. |
    | Event Monitoring | Provides visibility into who accesses data, from where, and how—and enables policies to proactively protect data. |
    
    1. Contact your Salesforce Account Executive to confirm Shield licensing for your Government Cloud Plus org.
    2. Once licensed, follow the Shield setup documentation in Salesforce Help to configure Platform Encryption, Field Audit Trail, and Event Monitoring for your org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)
    
    Note Test Shield Platform Encryption in a sandbox before deploying to production. Encryption can affect search results, workflow rules, validation rules, and reports depending on which field types are encrypted.
4. Understand Data Masking for AI and Sandbox Environments
    
    **Einstein Trust Layer — Masking for Generative AI**
    
    When Prompt Builder sends data to a Large Language Model (LLM), the Einstein Trust Layer automatically applies two types of masking before the prompt leaves Salesforce:
    
    - **Field-Based Masking**: Identifies sensitive fields using Data Classification metadata and masks their values before transmission. Accurate field classification is required for this to function correctly.
    - **Pattern-Based Masking**: Uses machine learning to detect and mask data in specific formats—such as Social Security Numbers—even if the field is not explicitly tagged.
    
    No additional configuration is required to activate Einstein Trust Layer masking once Data Classification metadata is in place.