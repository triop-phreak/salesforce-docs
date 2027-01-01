---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75dcfea8ff97cd0b54d8c61a70c385142ddb38bbd05863f7b57904e447c82109
title: Data Cloud One
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_concept_data_cloud_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b8aece6857f5d7c5ea48d20befa30c845062f96954d5a764d8f311d004c3c1a
description: Data Cloud One connects your primary Salesforce org to a separate companion org. This connection lets users in the companion org view specific data model object data from the home org through shared data spaces, without needing a separate Data Cloud instance.
products:
  - Consumer Goods
release: "264"
---
# Data Cloud One

Data Cloud One connects your primary Salesforce org to a separate companion org. This connection lets users in the companion org view specific data model object data from the home org through shared data spaces, without needing a separate Data Cloud instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Make sure that you have installed and set up the applicable data kit in your home org.

- **[Data Cloud One Licenses](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud_one_licenses.htm&release=264.0.0&type=5)**  
    Review the license requirements for both the home org and the companion org when setting up Data Cloud One.
- **[Create the Connection from the Home Org](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_task_data_cloud_one_connect_home_org.htm&release=264.0.0&type=5)**  
    Create the link to the companion org from the Data Cloud One setup menu.
- **[Ingest Data from a Companion Org](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_task_data_cloud_one_configure_companion_org.htm&release=264.0.0&type=5)**  
    Transfer data from a Salesforce companion org into your home org by configuring a data stream.