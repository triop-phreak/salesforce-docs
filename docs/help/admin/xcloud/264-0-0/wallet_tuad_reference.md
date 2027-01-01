---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a36f1c2b236cfe4ade70e214b4c62d5fb9b86a82fb2a7fe10b33278061f9e85
title: TenantUsageAttrDetail Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tuad_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tuad_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ececfe5ad1036f59204d0e336000fe919c0cc1ba9bbcdcbdce49ae9a426676e9
description: The TenantUsageAttrDetail data lake object provides the ability for you to create reports for additional Data 360 attributes, for example, by data space. We plan to add additional attributes over time.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantUsageAttrDetail Data Lake Object

The TenantUsageAttrDetail data lake object provides the ability for you to create reports for additional Data 360 attributes, for example, by data space. We plan to add additional attributes over time.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantUsageAttrDetail DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| Creation Time | creationtime\_\_c | DateTime | Used for internal processing. |
| Customer Span Id | customerspanid\_\_c | Text | Identifier for the smallest unit of work within a larger transaction, typically used alongside Correlation Identifier, which links related billing events. |
| Data Space API Name | dataspaceapiname\_\_c | Text | The API name for the data space. |
| Event Time | eventtime\_\_c | DateTime | Time when the event occurred. |
| Tenant Billing Usage Event ID | tenantbillingusageeventid\_\_c | Text | The ID (foreign key) for the Tenant Billing Usage Event record. |
| Usage Reporting Org ID | usagereportingorgid\_\_c | Text | The 18-digit ID of the org that triggered the usage being billed. |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| Data Source | DataSource\_\_c | Text |
| Internal Organization | InternalOrganization\_\_c | Text |
| KQ\_tenantbillingusageeventid | KQ\_tenantbillingusageeventid\_\_c | Text |
| Status | status\_\_c | Text |

#### See Also

- [TenantBillingUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_tbue_reference.htm&release=264.0.0&type=5 "The TenantBillingUsageEvent data lake object (DLO) captures the raw consumption data sent from a service to Digital Wallet.")