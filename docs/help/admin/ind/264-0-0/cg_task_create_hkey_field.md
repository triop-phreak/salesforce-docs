---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b413f1200c81872378a93a6bfd701b07288e39d5a43315aa12fbc5cbd027baa4
title: Create HKey Fields for Consumer Goods Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_create_hkey_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_create_hkey_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfab78bcb635655f0f1c676c1d9ea6a79032710af2e492b14508cb2fb732e412
description: Create HKey fields for the Job Template and other objects before you upload files for the objects from static resources.
products:
  - Consumer Goods
release: "264"
---
# Create HKey Fields for Consumer Goods Objects

Create HKey fields for the Job Template and other objects before you upload files for the objects from static resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The HKey field is required for these objects:

- Data Type
- Mobile App Picklist Mapping
- Order Template
- Promotion Template
- Workflow
- Job Template

1. From Setup, go to Object Manager, and then find and select an object.
2. Click **Fields & Relationships**, and then click **New**.
3. Select **Text**.
4. Enter the field name as HKey and length as 100.
5. Enter a description.
6. Ensure that Unique isn't selected, select **External ID**, and then click **Next**.
7. For Field Level Security for Profile, select only **System Administrator**, and then click **Next**.
8. Remove all page layout selections.
9. Save your changes.