---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c47cfcbb39ab02b27a28b098a01d18426b43e7a5b9bc3f78ea714ebd4017529
title: Create a Proof of Insurance Template and Clone the Proof of Insurance Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_poi_temp_and_clone_the_poi_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_poi_temp_and_clone_the_poi_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fb77d6c783eb77afeec5ecfd5234404e8ab31b8355f25fd68a9326fea4241b
description: Create a customizable Proof of Insurance template and clone an Omniscript for guided insurance proof requests.
products:
  - Financial Services
release: "264"
---
# Create a Proof of Insurance Template and Clone the Proof of Insurance Omniscript

Create a customizable Proof of Insurance template and clone an Omniscript for guided insurance proof requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you begin, make sure that you verified the Omnistudio settings.

- [Enable the Omnistudio Metadata setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US).
- [Disable the Omnistudio Managed Package Runtime setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US)​.

- **[Create a Proof of Insurance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_proof_of_insurance_template.htm&release=264.0.0&type=5)**  
    To fill the Insurance proof details that are required for Insurance Proof, create a PDF template. These form fields are used by Omnistudio Data Mapper to fill the PDF form.
- **[Clone and Activate the Proof of Insurance Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_proof_of_insurance_omniscript.htm&release=264.0.0&type=5)**  
    To give your users a guided path for requesting the insurance proof, clone and activate the FSCIns/RequestInsuranceProof Omniscript. Use the Omniscript as it is, or customize it to meet the needs of your business.