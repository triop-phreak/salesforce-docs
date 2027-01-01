---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a850ef9527c124747b7c71c353816d8527eb3f5d181443f5ed177f4362d99bbe
title: Configure Namespace with Both Salesforce Industry and Omnistudio Packages Installed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_namespace_with_both_salesforce_industry_and_omnistudio_packages_installed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_namespace_with_both_salesforce_industry_and_omnistudio_packages_installed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 149857daeb846e585b03c91ed877dde5fffbfde42cb3de639a380cbe709b9aeb
description: If you install the Salesforce Industry package and then install the Omnistudio package, some of the components of the Omniscripts are installed with the Salesforce Industry package namespace.
products:
  - Omnistudio Document Generation
release: "264"
---
# Configure Namespace with Both Salesforce Industry and Omnistudio Packages Installed

If you install the Salesforce Industry package and then install the Omnistudio package, some of the components of the Omniscripts are installed with the Salesforce Industry package namespace.

1. Find the namespace for your Omnistudio package in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages , and then select **Installed Packages**.
    2. On the Installed Packages page, select the Omnistudio package, and note the Namespace Prefix value.
2. Update client-side Omniscripts.
    1. From the App Launcher, find and select **Omniscripts**.
    2. Search for the docGenerationSample/fndSingleDocxLwc Omniscript.
    3. Expand the Omniscript, and click the active version of the Omniscript.
    4. Select **PickTemplate**.
        
        ![Update namespace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm_update_component_namespace.png)
    5. In Lightning Web Component Name, replace the namespace with the Omnistudio package namespace.
        
        For example, if the Lightning Web Component Name value is <namespace>\_\_<component> and the Omnistudio package namespace is omnistudio, then the updated Lightning Web Component Name value must be omnistudio\_\_<component>.
    6. Activate the Omniscript.
    7. Similarly, update the docGenerationSample/fndMultiDocxLwc and docGenerationSample/fndMultiPDFConvertLwc Omniscripts.
3. Update server-side Omniscript.
    1. From the App Launcher, find and select **Omniscripts**.
    2. Search for the docGenerationSample/fndsingleDocxServersideLwc Omniscript.
    3. Expand the Omniscript, and click the active version of the Omniscript.
    4. Click **Deactivate Version**.
    5. Select **PickTemplate**.
    6. In Lightning Web Component Name, replace the namespace with the Omnistudio package namespace.
    7. Select **ServerSideDocGeneration**, and then click the link icon next to the Integration Procedure field on the INTEGRATION PROCEDURE ACTION PROPERTIES panel.
        
        ![Update integration procedure action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm_update_integration_procedure_action.png)
    8. Replace the namespace in the Remote Class value with the Omnistudio package namespace.
        
        ![Update remote action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm_update_remote_actions.png)
    9. Click **Activate Version** and close the tab.
    10. Similarly, update these integration procedure actions:
        
        - Integration procedure action: ServerSideDocGenerationWithTokenData and remote action: generateDocumentWithTokenDataService.
        - Integration procedure action: ServerSidePdfGeneration and remote action: generateDocumentServicePDF.