---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7774a32945afd3b6d2a1ea6ec58219ecf4fbdb7072132a4064fcdeb4dbc9ae7e
title: Why Can’t I Open the Document Template Designer After Completing the Omnistudio Document Generation Post Installation Steps?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_why_cant_i_open_the_document_template_designer_after_completing_the_omnistudio_document_generation_post_installation_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_why_cant_i_open_the_document_template_designer_after_completing_the_omnistudio_document_generation_post_installation_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b64df1366a5b48a1800504d8f3fa1c74ce87bbd646ce11e2e6662cb244145b6
description: You see an error message when you try to open the Document Template Designer because the Clickjack Protection settings are active for your org. Add your blocked domain URLs to the trusted domains list to open the Document Template Designer.
products:
  - Omnistudio Document Generation
release: "264"
---
# Why Can’t I Open the Document Template Designer After Completing the Omnistudio Document Generation Post Installation Steps?

You see an error message when you try to open the Document Template Designer because the Clickjack Protection settings are active for your org. Add your blocked domain URLs to the trusted domains list to open the Document Template Designer.

These clickjack protection settings are active:

- Enable clickjack protection for customer Visualforce pages with standard headers
- Enable clickjack protection for customer Visualforce pages with headers disabled

Here's an example of the error: Refused to frame '\[MyDomain\].vf.force.com/' because an ancestor violates the following Content Security Policy directive: "frame-ancestors 'self' \[MyDomain\].lightning.force.com".

1. From Setup, in the Quick Find box, enter session, and then select **Session Settings**.
2. Scroll to Trusted Domains and click **Add Domain**.
3. Do the following:
    1. Enter your org’s visualforce.com URL.
        
        For example, \[MyDomain\].vf.force.com/.
    2. Select iFrame Type as **Visualforce Pages**.
    3. Save your changes.
    4. Enter your org's lightning.force.com URL.
        
        For example, \[MyDomain\].lightning.force.com.
    5. Select iFrame Type as **Visualforce Pages**.
    6. Save your changes.
        
        The Session Settings page opens.
4. Save your changes.