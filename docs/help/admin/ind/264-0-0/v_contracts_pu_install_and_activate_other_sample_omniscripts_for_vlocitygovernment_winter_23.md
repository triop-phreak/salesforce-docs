---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46581370f63538735c0b4608ff90676a6f7373ec6cb0362b54618967820dec3c
title: Install and Activate Other Sample Omniscripts for Vlocity Government Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_install_and_activate_other_sample_omniscripts_for_vlocitygovernment_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_other_sample_omniscripts_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72777b173abe50c28c8ce504bfc921f763e135f8d870ce068bb7825f789b6d5
description: Install and activate other two sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Install and Activate Other Sample Omniscripts for Vlocity Government Winter '23 and Later Releases

Install and activate other two sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.

1. Using the App Launcher, open the Vlocity Templates tab.
2. Click the upper-right dropdown arrow and click **Install DocGenerationSample**.
3. Select all the items, and click **Next** twice.
4. Click **Activate Now**.
5. Click **Next**, and **Done**.
6. Repeat Steps 2–5 but select **Install DocGenerationSampleLwc** in step 2.
    
    Attention
    
    In Spring '25, Salesforce is retiring the Visualforce-based document generation Omniscripts included in the Install DocGenerationSample datapack from the Industries Communications, Media, Energy & Utilities (CME), and Insurance (INS) managed packages. Salesforce won't support or upgrade the sample or cloned versions of the retired VF Omniscripts. You must transition to the Lightning Web Components-based Omniscripts, which are already available in the Install DocGenerationSampleLwc datapack of these managed packages. See ​[Visualforce-Based Document Generation Omniscripts Are Being Retired](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vf_document_generation_omniscripts_are_being_retired.htm&release=264.0.0&type=5 "Starting Spring ’25, we’re retiring four Visualforce-based Document Generation Omniscripts from the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. The affected Omniscripts are generic document generation, singleDocxVF, multiDocxVF, and singleWebVF. These Omniscripts and their clones are no longer supported by Salesforce and won’t receive any future updates. To continue using Omniscripts for document generation, transition to Lightning Web Component-based Omniscripts instead. Sample Lightning Web Component-based Omniscripts, such as singleDocxLwc, multiDocxLwc, and singleWebLwc, are already available in the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. This change helps you take advantage of the latest features and functionalities from Salesforce, and create the documents that you need, when you need them.")​.