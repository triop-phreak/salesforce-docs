---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b316e71499f23c156be4f7f801e2d65111a2d563567fa324bbd1a6216c0faddc
title: The JobId and the Document Generation Process Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_the_jobid_and_the_document_generation_process_record_page_391895.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_the_jobid_and_the_document_generation_process_record_page_391895.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc90e6f0274f1ce39c09ecc3db313721ffd754046866d3e9ebe9cee67de3983
description: If the Omniscript completed with a JobId but no document was generated, you can use the JobId to view the Document Generation Process record page and troubleshoot the problem.
products:
  - Omnistudio Document Generation
release: "264"
---
# The JobId and the Document Generation Process Record Page

If the Omniscript completed with a JobId but no document was generated, you can use the JobId to view the Document Generation Process record page and troubleshoot the problem.

While logged into your org, enter a URL in this format:

```
https://org-hostname/JobId
```

For example, if the hostname of your org is `acme.lightning.force.com` and the JobId is `0nnR000000000VnIAI`, the URL is:

```
https://acme.lightning.force.com/0nnR000000000VnIAI 
```

This URL takes you to the Document Generation Process record page, which lists information that can be helpful for troubleshooting. Here’s an example Document Generation Process record page:

![Illustrates the Document Generation Process Record UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/docgenprocessrecord.png)