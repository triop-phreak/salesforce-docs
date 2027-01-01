---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9228478a418c2b4d209915a222e2711ce491b0513de1c9234a141eb1d67e113c
title: Set Up Data Cloud for Complaint Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_data_cloud_for_complaint_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_complaint_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2ef174913ccd2d9afd91242629881d37e4b886fe3883e8b28cd8c0749bad4f
description: Grant the Data Cloud Salesforce Connector access to complaint and regulatory code records, ingest the records into Data Cloud, and create a search index that the Complaint Resolution Agent can query.
products:
  - Public Sector
release: "264"
---
# Set Up Data Cloud for Complaint Resolution

Grant the Data Cloud Salesforce Connector access to complaint and regulatory code records, ingest the records into Data Cloud, and create a search index that the Complaint Resolution Agent can query.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete the steps in [Clone the Employee Experience for Public Sector Permission Set](https://help.salesforce.com/s/articleView?id=ind.psc_clone_employee_experience_permission_set.htm&release=264.0.0&type=5 "Clone the Employee Experience for Public Sector permission set, add object access for assessment and complaint records, and assign the cloned permission set to platform users.").

1. Grant the Data Cloud Salesforce Connector the system permissions it needs to ingest Public Sector records.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select **Data Cloud Salesforce Connector**, and then click **System Permissions**.
    3. Turn on these system permissions: **Provides access to Complaints Management features and objects**, **Grant users access to Public Sector features**, and **Allows internal org users to access Investigative Case Management objects and features**.
2. In the Data Cloud Salesforce Connector permission set, open **Object Settings** and grant **Read** access to all fields on these objects.
    1. Public Complaint
    2. Regulatory Code
3. Create the data streams that ingest complaint and regulatory code records into Data Cloud.
    1. From the App Launcher, open **Data Cloud**.
    2. Go to **Data Streams** | **New** | **Salesforce CRM** | **All Objects**.
    3. Create a data stream for the Public Complaint object. Set Category to **Other** and deploy the stream.
    4. Create a data stream for the Regulatory Code object. Set Category to **Other** and deploy the stream.
4. For each data stream, open **Data Mapping** and create a custom data model object.
5. Create a hybrid search index. Select the Complaint Summary field for chunking, and add the Status field as a filter.
    
    See [Create a Search Index in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_search_index.htm&language=en_US).
6. Assign the **Data Cloud User** and **Agent Platform Builder** permission sets to the admin user.