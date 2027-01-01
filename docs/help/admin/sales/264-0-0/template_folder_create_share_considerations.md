---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1cad378c1cc7c5437d06d82464b7757128be64f8eaea4e298cb17b4853c9d64
title: Considerations for Email Template Folders and Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/template_folder_create_share_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.template_folder_create_share_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c4e4b429871bb740d5d42884e8d1c60d638ea009262be4511cb0dcbc68b6e7f
description: As you manage and share email templates and their folders, keep these considerations in mind.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Email Template Folders and Sharing

As you manage and share email templates and their folders, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Folder names must be unique between Salesforce Classic and Lightning Experience.
- Partner portal users can access public email templates.

## Lightning Experience

- Sharing on Lightning email templates is inherited from the folder it is in.
- Subfolders inherit sharing from the parent folder.
- Sharing a folder shares:
    - All the templates in that folder
    - All subfolders in that folder, along with their email templates
    - Any new templates that are added to the folder in the future
- Lightning Email Template folders are supported in first-generation managed packaging only.

## Salesforce Classic

- Classic email templates can’t be saved to Lightning template folders and vice versa.
- Classic email templates maintain their own folders and folder sharing settings in Lightning Experience.
- Classic email templates and folders don’t show up on the Lightning email templates home. Changes to Classic template folders must be made in Setup.

#### See Also

- [_Salesforce DX Developer Guide_: Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp.htm)