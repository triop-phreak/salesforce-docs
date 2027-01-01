---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6505c1c7c66e904d929438ed51bff7d39eb5aae2a156298de55de2a6df8a5f3d
title: Granular Data Center Data Stream Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802d377d6007fb6dfa89a4a27f601631ba097e8e433e64de019f0cbc2fe4eb56
description: Create a Granular Data Center data stream to ingest granular data, such as event level or keyword level data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Granular Data Center Data Stream Creation

Create a Granular Data Center data stream to ingest granular data, such as event level or keyword level data.

There are three ways to pull data:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Drag &amp; Drop</td><td class="slds-cell-wrap">Select a file stored on your computer, and drop it here. This uploaded file shows how data is previewed and mapped before the data stream and table are created within the Granular Data Center. These file formats are supported: .csv, .tsv, and .json</td></tr><tr class=""><td class="slds-cell-wrap">Technical Vendor</td><td class="slds-cell-wrap">Retrieve data by selecting from a list of available vendors. Technical vendors are data storage services such as DropBox and Amazon S3.</td></tr><tr class=""><td class="slds-cell-wrap">Marketing Vendor API Connection</td><td class="slds-cell-wrap">Retrieve data from a list of available platforms. Marketing vendors are for retrieving data from designated platforms such as Google ads and Facebook ads. These API connectors differ from regular Marketing Cloud Intelligence API connectors. They’re capable of retrieving high-volume granular data. Some of these connectors are only available in the Marketplace. To see more connectors, click <strong class="uicontrol">Go to Marketplace</strong> for more connectors.</td></tr></tbody></table>

- **[Use a Technical Vendor to Create a Granular Data Center Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_tech.htm&release=264.0.0&type=5)**  
    To create a Granular Data Center data stream, use a technical vendor. A technical vendor is a data storage service, such as DropBox or Amazon S3. The process for defining the Granular Data Center data stream is dynamic according to the vendor, so it’s possible that not every step listed is relevant.
- **[Use a Marketing Vendor to Create a Granular Data Center Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_marketing.htm&release=264.0.0&type=5)**  
    Use a marketing vendor to pull in your granular data when creating a Granular Data Center data stream. Marketing vendors are set up the same way as Marketing Cloud Intelligence API connectors, but these connectors are big data compatible and work differently.