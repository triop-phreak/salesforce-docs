---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7967ce34ab1c3cdfd9a48a66cb1eab27dced565197240fe13d03ddec5ef9ba17
title: "Salesforce CRM: Loyalty Program Member Promotion Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-mem-promo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-mem-promo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67d8bf1c559db31176288266d34a30559a195348a91706ecd08d4e73b37a23bf
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Member Promotion Mapping

These data mappings are for the Loyalty Program Member Promotion DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Data about a member’s promotion usage. For cumulative type promotions, the member’s progress is tracked towards achieving the target of the promotion.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Member Promotion object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                            | DLO Field Data Type | DMO                              | DMO Field Name                      |
| ------------------------------------ | ------------------- | -------------------------------- | ----------------------------------- |
| Created Date                         | datetime            | Loyalty Program Member Promotion | Created Date                        |
| Cumulative Usage Complete Percentage | percent             | Loyalty Program Member Promotion | Cumulative Usage Complete Percent   |
| Cumulative Usage Completed           | int                 | Loyalty Program Member Promotion | Cumulative Usage Completed          |
| CumulativeUsageTarget                | int                 | Loyalty Program Member Promotion | Cumulative Usage Target             |
| Loyalty Program Member Promotion ID  | id                  | Loyalty Program Member Promotion | Loyalty Program Member Promotion Id |
| Last Modified Date                   | datetime            | Loyalty Program Member Promotion | Last Modified Date                  |
| Loyalty Program Member ID            | reference           | Loyalty Program Member Promotion | Loyalty Program Member              |
| Promotion ID                         | reference           | Loyalty Program Member Promotion | Promotion                           |
