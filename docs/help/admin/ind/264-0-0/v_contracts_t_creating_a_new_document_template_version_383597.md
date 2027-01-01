---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 652c3584c9b15fe06810836f07e28ed13d388bdf67d20dd21975fb5881ada566
title: Creating a New Document Template Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_new_document_template_version_383597.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_document_template_version_383597.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c631a974f30245320c9ac20d11d6eaa96b57dd410ce65bb02f55eb284952d7aa
description: When you create a new version of a contract document template, contracts that use the previous template version will not change. Changes apply only to new contracts created using the new document template version.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New Document Template Version

When you create a new version of a contract document template, contracts that use the previous template version will not change. Changes apply only to new contracts created using the new document template version.

You must save a contract document template before you can activate it. If you activate a new template version, Vlocity CLM deactivates the current active version.

When you create a new version of a Vlocity Document Template that is based on a Microsoft Word or Microsoft PowerPoint file, Vlocity CLM copies the settings and file from the previous version to the new version. You can delete the file and upload a new file if necessary. You cannot delete the file associated with an older version of a Vlocity Document Template. You must create a new version and delete the file from it.

You can create a new version of an active template. If a template is not active, the **Create New Version** button does not appear.

To create a new document template version:

1. Go to the Vlocity Document Template tab.
2. Expand the template for which to create a new version.
3. Click the template name.
4. Click **Create New Version**.
    
    ![On Version Screen for a document. In top right corner of screen is a blue button titled Create New Version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_version.jpg)
5. Edit the template details.
    
    For more information, see [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material.").
6. Click **Save All Sections** or **Save Template Details**.
7. Click **Activate**. Activating the new template deactivates the previous template and changes the version.