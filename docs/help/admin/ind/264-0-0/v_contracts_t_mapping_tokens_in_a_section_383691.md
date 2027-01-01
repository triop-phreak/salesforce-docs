---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ceab64d098283600c4716814df0c1eb08792756ec3bf698adcd8158cb71fb78
title: Mapping Tokens in a Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_mapping_tokens_in_a_section_383691.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c69353ca980397f01b58754dff85064cbe10975147fe94e820144798c5bf2dc
description: Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Mapping Tokens in a Section

Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the **Contract Name** field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

This procedure applies to object-based Web templates only. Vlocity Web templates don't support nested tokens.

A contract document template can contain many sections. You can use a token only once in a template. After you use a token in one section, you cannot use it again in that section, nor can you use it in any other section in the template. For example, if you enter a paragraph such as: "This agreement between `%%client%%` and `%%company%%`," you can’t use `%%client%%` or `%%company%%` again in the contract at all.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

In Vlocity CMT v15, if you use the same token more than once, an error will not occur. Instead, the value of the first field is returned for all uses of the token.

To map a token in a section:

1. In the Document Template Designer, in the rich text editor, enter the token in the format:
    
    %%token%%
    
    For example, `%%CustomerAddress%%`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    When you add one token immediately before another token, you must leave an empty space between them, for example `%%ContactName%% %%CustomerAddress%%`. If you do not include a space between the tokens, Vlocity CLM does not know where one token ends and the other begins.
    
    Each token appears below the rich text editor.
    
    ![A %%CustomerAddress%% token and a %%Date%% token mapped to the Contract object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_tokensnotset.jpg)
2. Click **Define Mapping**.
    
    The **Token Mapping** dialog box opens.
    
    ![Mapping %%CustomerAddress%% to the BillingAddress field in the Token Mapping dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_tokenmappingdialog.jpg)
3. Select the field on which to map the token.
4. Click **Apply**.
    
    ![A document section with a %%CustomerAddress%% token mapped to the Contract BillingAddress field and a %%Date%% token mapped to the Contract ActivatedDate Field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_tokens.jpg)