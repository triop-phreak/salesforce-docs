---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2831203bb27096ec96fa356556cc15bfea6ebce5eb77691be8b0ec90c8fce04a
title: Install and Activate Other Sample Omniscripts for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_install_and_activate_other_sample_omniscripts_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_other_sample_omniscripts_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 336f3497325acd48f53ac1c40539111a8b493d3a638ebce1e1f0d7f264bf5d1c
description: Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Install and Activate Other Sample Omniscripts for CME Winter '23 and Later Releases

Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.

1. Using the App Launcher, open **Vlocity Templates**.
2. Click the upper-right dropdown arrow and click one of the following:
    
    - **Install DocGenerationSample**
    - **Install DocGenerationSampleLwc**
    - **Install AsynQuoteToContractSample**
3. Select all the items, and click **Next** twice.
4. Click **Activate Now**.
5. Click **Next**, and **Done**.
6. Repeat Steps 2–5 until you've imported and activated all the datapacks.
    
    Attention
    
    In Spring '25, Salesforce is retiring the Visualforce-based document generation Omniscripts included in the Install DocGenerationSample datapack from the Industries Communications, Media, Energy & Utilities (CME), and Insurance (INS) managed packages. Salesforce won't support or upgrade the sample or cloned versions of the retired VF Omniscripts. You must transition to the Lightning Web Components-based Omniscripts, which are already available in the Install DocGenerationSampleLwc datapack of these managed packages. See ​​[Visualforce-Based Document Generation Omniscripts Are Being Retired](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vf_document_generation_omniscripts_are_being_retired.htm&release=264.0.0&type=5 "Starting Spring ’25, we’re retiring four Visualforce-based Document Generation Omniscripts from the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. The affected Omniscripts are generic document generation, singleDocxVF, multiDocxVF, and singleWebVF. These Omniscripts and their clones are no longer supported by Salesforce and won’t receive any future updates. To continue using Omniscripts for document generation, transition to Lightning Web Component-based Omniscripts instead. Sample Lightning Web Component-based Omniscripts, such as singleDocxLwc, multiDocxLwc, and singleWebLwc, are already available in the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. This change helps you take advantage of the latest features and functionalities from Salesforce, and create the documents that you need, when you need them.")​​.