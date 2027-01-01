---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23102ae6ba18b6af01df12d1f896caf63021e730c4e2be62b24c88e9652f4530
title: Test a Web Template by Using Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_test_a_web_template_by_using_data_383150.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_test_a_web_template_by_using_data_383150.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a76b2e538d92aad232e089addfdc9dd49666a301c2bca56afc962cb3aa7ee970
description: Test Template lets you quickly preview the Web template by using actual data. Ensure that you specify the mapping Omnistudio Data Mapper and extract Data Mapper or Custom Class in the document template. The Test Template button opens the docGenerationSample/singleWebLwc Omniscript. The singleWebLwc Omniscript requires either an object ID, Account ID, Contract ID, or Quote ID.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Test a Web Template by Using Data

Test Template lets you quickly preview the Web template by using actual data. Ensure that you specify the mapping Omnistudio Data Mapper and extract Data Mapper or Custom Class in the document template. The Test Template button opens the docGenerationSample/singleWebLwc Omniscript. The singleWebLwc Omniscript requires either an object ID, Account ID, Contract ID, or Quote ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

LWC Omniscripts and their associated Data Mappers are available in the Install DocGenerationSampleLwc datapack; import these assets when you either install or upgrade.For more information, see [Post-Installation Steps for Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_installation_steps_for_vlocity_contract_lifecycle_management_351714.htm&release=264.0.0&type=5 "After you install a new release of ​Salesforce Industries Communications, Media, and Energy, Vlocity Health, or Vlocity Government, you must complete post-installation steps for Vlocity Contract Lifecycle Management.") and [Post-Upgrade Steps for Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_vlocity_contract_lifecycle_management_360680.htm&release=264.0.0&type=5 "After you upgrade to a new release of ​Salesforce Industries Communications, Media, and Energy, Vlocity Health, or Vlocity Government, you must complete post-upgrade steps for Vlocity Contract Lifecycle Management.") .

Activate the TestWebGenerationLWC Vlocity Action, so that when you click the Test Template button, the Web template calls the TestWebGenerationLWC Vlocity Action and navigates to the target URL. For more information, see [Vlocity Actions](https://help.salesforce.com/s/articleview?id=xcloud.os_vlocity_actions.htm&type=5).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

The Test Template button is active only if you:

- Set Token Mapping as JSON.
- Specify the mapping and extract Data Mappers in the Mapping Data Mapper Bundle Name and Data Extract Data Mapper Bundle Name fields.

To test a Web template:

1. In the Document Template Designer, click **Test Template**.
    
    The Enter Object ID window opens.
2. In the Object ID box, enter the object ID.
    
    ![Enter Object ID screen. Object Id is a required field on the right. Left shows first of three steps. Bottom right blue button is Next. Text on left corner reads Save for Later.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_web_2.png)
3. Click **Next**.
    
    The Generation Options window opens. For more information on generation options, see [Using the docGenerationSample/singleWebLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.htm&release=264.0.0&type=5 "This Omniscript generates documents from Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.").
    
    ![Generation options Screen. Four drop downs; Download file format, attach file format, document viewer, Use Template OR Extract. Last line is text entry for a document title. Blue text on left reads Save for Later. Blue button on right is Next. Far right shows this is second of three steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_web_3.png)
    
    The default Document Title is TestDocument. If you don't provide a document title, the Omniscript picks the Web Template name.
4. Click **Next**.
    
    The document is generated. The tokens are replaced with the account details.
    
    The previewer shows the document title with the \_test\_datestamp\_timestampextension. For example, TestDocument\_testyearmonthdate\_HHmmss.docx.
    
    ![Generate Document Screen. Shows document name in red outlined box with preview of text below. Buttons on mid right show Download Word followed by Download pdf. Far right show this is the third of three steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_web_4.png)
5. You can download the generated document either in .docx or .pdf format by using the Download Word or Download PDF button, respectively. The documents download with Document Title as the file name.