---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4593d47c66427560aa7bf061578e4c000d692db04399ae0576e8fc40682b0571
title: Manage Document Template Versions for Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_a_new_foundation_document_template_version_392654.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_a_new_foundation_document_template_version_392654.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 750df8ec87ed3dacf4f6106b4808cc9b2c8017b441357a35d58c950c8fc5f22b
description: When you create a new version of a document template, the settings and Microsoft Word or Microsoft PowerPoint file from the previous version are copied to the new version. You can delete the file and upload a new file if necessary.
products:
  - Omnistudio Document Generation
release: "264"
---
# Manage Document Template Versions for Omnistudio Document Generation

When you create a new version of a document template, the settings and Microsoft Word or Microsoft PowerPoint file from the previous version are copied to the new version. You can delete the file and upload a new file if necessary.

You can create a new version of an active template. If a template isn’t active, the **Create New Version** button doesn’t appear. If you activate the new template version, the previous version is deactivated.

To create a new document template version:

1. Go to the Document Template tab.
2. Expand the template for which to create a new version.
3. Click the template name.
4. Click **Create New Version**.
5. Edit the template details.
6. Click **Save Template Details**.
7. Click **Activate**.
    
    Activating the new template deactivates the previous template and changes the version.

## Update a Document Template

Templates are versioned and only one version can be active at a time. You can’t update an active template. To update an active template, you must either deactivate it or create a new version.

To update a document template:

1. Go to the Document Template tab.
2. Expand the template to update.
3. Click **Edit**.
4. Click **Deactivate Template**.
5. Edit the template details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    We recommend editing templates using Microsoft Word or Microsoft PowerPoint in a Windows environment.
6. To activate the template, click **Activate**.