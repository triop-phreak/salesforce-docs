---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7d60f42e6fed3eaa56adc6dd773b8e0d9852ccd512616480c525ae0e488c0d
title: Data 360 in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 920a068cd158787b211bf940b4e1bc2bbaa7e2dde961b44ae20ed3c3ef1affae
description: Salesforce Data 360 in Government Cloud helps government agencies securely connect, unify, and act on data from diverse sources, including structured and unstructured data. Gain a full view of constituents and operations for informed decisions and personalized services while maintaining data integrity, security, and compliance.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Data 360 in Government Cloud

Salesforce Data 360 in Government Cloud helps government agencies securely connect, unify, and act on data from diverse sources, including structured and unstructured data. Gain a full view of constituents and operations for informed decisions and personalized services while maintaining data integrity, security, and compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> and <strong>Enterprise</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Agencies can use Data 360 in Government Cloud to securely unify data while meeting compliance needs. Data 360 offers a central data and application platform for government use, while maintaining safe, compliant operations.

## Compliance for Data 360 in Government Cloud

Data 360 is Federal Risk and Authorization Management Program (FedRAMP) High authorized for Government Cloud Plus customers.

## Considerations for Platform Encryption for Data 360 in Government Cloud

Platform Encryption for Data 360 in Government Cloud supports forward encryption only. Data ingested before you enable Platform Encryption remains unencrypted. Platform Encryption for Sales Cloud, Service Cloud, and Industries Cloud aren’t affected by these limitations.

Salesforce recommends enabling Platform Encryption for Data 360, when required, immediately upon receiving access to Data 360 in Government Cloud Plus.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_warning.png)

Warning If you require Platform Encryption on Data 360 data, enable encryption before you ingest data into Data 360.

## Limitations for Data 360 Connectors and Integrations in Government Cloud

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Integrations for Airtable, IBM DB2, Power BI XMLA are unavailable in Government Cloud.

Data 360 in Government Cloud supports all connectors and integrations, unless specific exceptions are outlined in the Developer Portal for Data 360. See available [Data 360 Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html).

These connectors are available with limitations.

   
| Connectors | Availability in Government Cloud - Plus | Third-Party Software License Required | Limitations |
| --- | --- | --- | --- |
| Amazon RedShift | Yes | Yes | Amazon Redshift doesn’t support zero-copy data sharing in Government Cloud. |
| Databricks | Yes | Yes | Databricks doesn’t support zero-copy data sharing in Government Cloud. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Beta versions of Data 360 connectors and integrations are provided as a preview and aren’t part of Services listed under your Main Services Agreement (MSA) with Salesforce. Use these features at your sole discretion. Make purchase decisions only based on generally available products and features. Salesforce doesn’t guarantee general availability of beta versions of Data 360 connectors and integrations within any particular timeframe, or at all, and can discontinue them at any time. Beta connectors and integrations are for evaluation purposes only, not for production use. They are offered as-is and aren't supported. Salesforce has no liability for any harm or damage arising out of or in connection with them. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related non-Salesforce applications and content apply equally to your use of these features.

- **[Use Salesforce Personalization in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_use_personalization_in_government_cloud.htm&release=264.0.0&type=5)**  
    Deliver tailored digital experiences using Salesforce Personalization in Government Cloud. Salesforce Personalization helps to enhance outreach and improve citizen interaction within a secure Government Cloud environment. Assist agencies to better engage constituents and conduct outreach with relevant content and personalized communications while adhering to stringent government security and compliance standards.

#### See Also

- [Government Cloud Available Products and Features](https://help.salesforce.com/s/articleView?id=000396813&type=1&mode=1&language=en_US)
- [Platform Encryption for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_platform_encryption_for_data_cloud.htm&type=5&language=en_US)
- [Data Governance and Security](https://help.salesforce.com/s/articleView?id=data.c360_a_data_governance.htm&type=5&language=en_US)
- [_Trailhead:_ Data 360 Governance: Quick Look](https://trailhead.salesforce.com/content/learn/modules/data-cloud-governance-quick-look)
- [_Developer Guide:_ Data 360 Connectors](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html)