---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a0a48e944eee0c2f8b6bf1203fe406f2bc85538ae9e70ab234e3e1afe6f669f
title: Enable Server-Side Document Generation Setting for Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_enable_server_side_docgen_setting_omnistudio_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_enable_server_side_docgen_setting_omnistudio_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0531bf072faa71d23c1855345134c1135646c71c892dc143f65ac05b43754b01
description: Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.
products:
  - Salesforce Document Generation
release: "264"
---
# Enable Server-Side Document Generation Setting for Salesforce Document Generation

Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.

The Salesforce admins can directly enable the server-side document generation feature. To enable Server-Side document generation, configure the document generation setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note Enabling server-side document generation feature In Government Cloud and Government Cloud Plus environments could send data outside the authorized boundaries. For information on how to ensure your Salesforce org is configured to maintain FedRAMP/DoD compliance, refer to the Feature Enablement and Authorization Boundary Considerations section in the latest Salesforce Government Cloud and Government Cloud Plus Customer Configuration User Guide. For more information, contact your Salesforce Account Executive. To view a list of products and features available for Government Cloud, see ​ [Government Cloud Available Products and Features](https://help.salesforce.com/s/articleview?id=000384503&type=1) ​.

1. From Setup, click **Feature Setting**, click **Document Generation**, and then click **Document Generation Settings**.
2. Click **New**.
    
    The Document generation setting page opens.
3. Specify these parameters:
    
    - Label: DocumentGenerationSetting
    - Document Template Library Name: DocgenDocumentTemplateLibrary
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
        
        Note Ensure that the DocGenDocumentTemplateLibrary is available on the Libraries tab. If it isn't available, you must add the DocGenDocumentTemplateLibrary. To view the Libraries tab, select the **Salesforce CRM Content User** option in your user profile. From Setup, go to Users, and then click **Edit** on your user profile.
    - Preview Type: PDF
    - Turn on the **Enable Server-Side Document Generation** setting.
4. Click **Create**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note Client-Side document generation is supported by default with the DocGen license. No additional configurations are required to enable client-side document generation feature.