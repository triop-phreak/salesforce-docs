---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd5e574d634722b07d35487d964f405437d8f893da6cc4d2a3882cfc9e257e0
title: Configure a Document Schema for Licenses and Permits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_agentic_application_intake_document_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_document_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 025759587501fd00503335866f4da9b72a3ebd9ea277ee1ba2c7599cda6c43b0
description: Define which fields Unstructured Document Processing extracts from documents that license and permit applicants upload.
products:
  - Public Sector
release: "264"
---
# Configure a Document Schema for Licenses and Permits

Define which fields Unstructured Document Processing extracts from documents that license and permit applicants upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete [Set Up Unstructured Document Processing for Resumes](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_enable_unstructured_document_processing.htm&release=264.0.0&type=5 "Before applicants can upload resumes, enable Unstructured Document Processing and assign the permissions needed to upload documents and extract data.") first.

Your agency defines its own document schema. The fields that you extract depend on the documents that your applicants submit, so the product doesn't predefine them. Extracted values land on the Application Form object. A schema supports a maximum of 50 fields per root object or table, and 100 fields in total.

Give each field the same API name as the matching field in your intake flow so that extracted values reach the right fields. Field Type doesn't include a date option, so use String for dates. Prompt Instructions are optional and guide the extraction.

1. From the App Launcher, find and select **Process Content**, and then select **Document AI**.
2. Click **New**.
3. Select **Without a Source Object**, select **Create Manually**, and then click **Next**.
4. On the Fields tab, click **Add Field** for each field that you want to extract.
    
    Enter a name and an API name, select a field type, and optionally enter prompt instructions.
5. On the Tables tab, click **Add Table** for each group of repeating information, and then add the columns for each table.
6. Click **Save**, enter a name for the document schema configuration, and then click **Save Draft**.

![Example: Document Schema for an Establishment Application](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example: Document Schema for an Establishment Application

This example extracts contact and address details from an uploaded document and fills in the matching fields on the Establishment Information screen of the Business License Application flow. Use the same API name as the flow screen field.

 
| Output field API name | Flow screen field |
| --- | --- |
| Contact\_Name | Contact Name |
| Contact\_Email | Contact Email |
| Business\_Legal\_Name | Business Legal Name |
| CountryName | Country |
| Street | Street |
| City | City |
| State | State |
| Zip\_Code | Zip Code |