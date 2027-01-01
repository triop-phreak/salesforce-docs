---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d7d1ec727514726c852a0aa00f93101b3049e168fa5711f688f0a9352926fbc
title: "Workaround: Document Template Import Error Post Upgrade"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_workarounddocument_template_import_error_post_upgrade_391669.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_workarounddocument_template_import_error_post_upgrade_391669.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fc740e10267b1465803f10d7d24f0f929d70870fd764e87d660cf7c2cb24bb5
description: When you export a document template from a Summer '21 Omnistudio package org and try to import the template into a Winter '22 Omnistudio package org, an import error message appears. This procedure is a workaround to successfully import the document template to a Winter '22 Omnistudio org by manually modifying the .json datapack values.
products:
  - Omnistudio Document Generation
release: "264"
---
# Workaround: Document Template Import Error Post Upgrade

When you export a document template from a Summer '21 Omnistudio package org and try to import the template into a Winter '22 Omnistudio package org, an import error message appears. This procedure is a workaround to successfully import the document template to a Winter '22 Omnistudio org by manually modifying the .json datapack values.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

example

For example, the import error appears when you export a document template that was created in a Summer '21 Omnistudio package sandbox org and try to import that template into a new Winter '22 Omnistudio package sandbox org.

Manually modifying the .json datapack values using this procedure.

1. Open the .json file in an editor.
2. Expand the 0 node.
3. Search for the first two instances of the VlocityDataPackType key, and then edit the value from DocumentTemplate to DocumentTemplates. Add the letter s to the word template.
    
    ![The VlocityDataPackType under the dataPacks key.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_json_documenttemplates.png)
4. Save the .json file.
5. Import the modified .json file into the upgraded org. For more information, see [Importing a Contract Document Template](https://help.salesforce.com/s/articleView?id=ind.doc_gen_export_and_import_foundation_document_template_custom_classes_393202.htm&release=264.0.0&type=5 "If a Document Template uses a custom class, and you want to export the template from one org and import it into another org, you must move the custom class first. Importing a Document Template fails if the target org can't find the custom class associated with it.").