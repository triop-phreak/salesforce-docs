---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b377ab019ba424a71296550353447fbe4d7d7a38efe4873df2b09525270fa8d8
title: TenantBillingUsageEvent Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tbue_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tbue_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e89500527cd643e36c314838ccac84910207e098aaa16e1c601f322f57fd0754
description: The TenantBillingUsageEvent data lake object (DLO) captures the raw consumption data sent from a service to Digital Wallet.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantBillingUsageEvent Data Lake Object

The TenantBillingUsageEvent data lake object (DLO) captures the raw consumption data sent from a service to Digital Wallet.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantBillingUsageEvent DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| Additional Info | AdditionalInfo\_\_c | Text | A JSON field with key-value pairs that enable you to track and attribute consumption based on product-specific attributes for usage events. If this field is populated, then a TenantUsageAttrDetail record that points to this tenant usage event ID is created. |
| Business Environment Type | businessenvtype\_\_c | Text | The environment type of the org that triggered the usage: Production, Sandbox, or Scratch. |
| Correlation Identifier | CorrelationIdentifier\_\_c | Text | A unique identifier that links related billing usage events. |
| Entitlement Org ID | EntitlementOrgId\_\_c | Text | The 18-digit ID of the org that holds the entitlements from which the reported usage is drawn. |
| Event Time | EventTime\_\_c | DateTime | Time when the event occurred. |
| Feature Developer Name | FeatureDeveloperName\_\_c | Text | The developer name (API) for the feature associated with this usage. |
| ID | id\_\_c | Text | The unique identifier (primary key) for the DLO. |
| Resource ID Or API Name | ResourceIdOrApiName\_\_c | Text | The unique ID or API name used to identify the resource related to the usage event. |
| Resource Type | ResourceType\_\_c | Text | The object associated with the resource. |
| Root Resource ID or API Name | RootResourceidOrApiName\_\_c | Text | The ID or API name for the resource that generated the usage. |
| Root Resource Type | RootResourceType\_\_c | Text | The object type for the root resource. |
| Usage Reporting Org ID | UsageReportingOrgId\_\_c | Text | In most cases it’s the 18-digit ID of the org that triggered the usage being billed. |
| Usage Value | UsageValue\_\_c | Number | Represents the raw, unweighted amount of usage consumed. |
| User ID | UserId\_\_c | Text | Salesforce user identifier (005 prefix) for the user associated with the Agentforce standard or custom action consumption. This field is populated only for Employee Users using an Agentforce Employee Agent (authenticated internal employees interacting with internal-facing agents). |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| cdp\_sys\_PartitionDate | cdp\_sys\_PartitionDate\_\_c | DateTime |
| cdp\_sys\_SourceVersion | cdp\_sys\_SourceVersion\_\_c | Text |
| Data Source | DataSource\_\_c | Text |
| Data Source Object | DataSourceObject\_\_c | Text |
| Extract Time | ExtractTime\_\_c | DateTime |
| Internal Organization | InternalOrganization\_\_c | Text |
| KQ\_id | KQ\_id\_\_c | Text |

#### See Also

- [TenantUsageAttrDetail Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_tuad_reference.htm&release=264.0.0&type=5 "The TenantUsageAttrDetail data lake object provides the ability for you to create reports for additional Data 360 attributes, for example, by data space. We plan to add additional attributes over time.")