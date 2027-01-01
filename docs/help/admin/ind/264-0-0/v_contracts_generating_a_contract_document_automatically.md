---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09985a285ec5391e5a99697fb812670e940b635e3595aaa2a32e7783996997b2
title: Generating a Contract Document Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_generating_a_contract_document_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_generating_a_contract_document_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd4781f12e482d5ab1211b4e227e3ce28a6415bbe31e431664191904d7915a8c
description: You can set up Vlocity CLM to automatically generate a contract document when it creates a contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Generating a Contract Document Automatically

You can set up Vlocity CLM to automatically generate a contract document when it creates a contract.

Vlocity CLM uses the Salesforce.com PDF rendering service to create PDF documents. This service has its limitations. For more information, see "[Visualforce PDF Rendering Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_considerations.htm)," in the **Visualforce Developer Guide**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

If you have just upgraded CLM, or you have not set up this feature since your upgrade, you must run the following script in the Developer Console:

```
<namespace>.cmPostInstallClass.upgradeCustomSettingsToContractTypes(); 
```

To generate a contract document automatically:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Contract Management Configuration Setup, click **Manage**.
4. Next to AutoFillTemplate, click **Edit**.
    
    ![The Contract Management Configuration Setup page for the AutoFillTemplate setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/generate_a_contract_document.jpg)
5. In **Setup Value** , enter Yes.
6. Click **Save**.