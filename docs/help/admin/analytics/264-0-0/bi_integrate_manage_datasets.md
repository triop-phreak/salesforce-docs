---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50291d3703dde47b7f21b679efcd2e82ca6c6cd0ef3af2fb2af0ba72fe1be4dc
title: Manage Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_manage_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_manage_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c447fadd18a14f054013ee4399f348b829c3ff3a37683c26af02cb82c90a23dd
description: Edit a dataset to update its data, change its extended metadata, apply row-level security, or restore the dataset to a previous version.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Datasets

Edit a dataset to update its data, change its extended metadata, apply row-level security, or restore the dataset to a previous version.

You can manage your datasets on the Datasets tab of Data Manager.

![Dataset list in data manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_list.png)

Use the search box (1) to find datasets. Click a column header (2) to sort by that column. If you have the Manage Analytics permission, datasets in users’ private apps are visible here.

- **[Set Up Dataset Security to Control Access to Rows](https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_row_level.htm&release=264.0.0&type=5)**  
    If a CRM Analytics user has access to a dataset, the user has access to all records in the dataset by default. To restrict access to records, you can implement row-level security on a dataset when you use sharing inheritance and security predicates. Sharing inheritance automatically applies a Salesforce object’s sharing logic to the dataset’s rows. A security predicate is a manually assigned filter condition that defines dataset row access.
- **[Edit a Dataset](https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_edit.htm&release=264.0.0&type=5)**  
    Edit a dataset to change its name, app, security, or extended metadata (XMD). You can also replace data in a dataset, restore it to a previous version, or delete it. The dataset edit page also provides key information about when the dataset was created and last updated, and where it is used.
- **[Delete a Dataset](https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_delete.htm&release=264.0.0&type=5)**  
    Delete unnecessary datasets to reduce app clutter and avoid reaching your org's total row limit for all registered datasets. You can delete datasets from shared apps on which you have at least Editor access, your My Private App, and, with a special user permission, another user’s My Private App.