---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f153901aee894bc301d871c70c0c102f3893ab9b1f38525a8ac379e68977698
title: "Salesforce CRM: Loyalty Program Member Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-mem.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-mem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d381a122152211071b767c7dc80079f1783227708aadf6816975510c2d26d10d
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Member Mapping

These data mappings are for the Loyalty Program Member DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This data includes information about a member of the loyalty program and their individual or corporate membership details.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Member object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                          | DLO Field Data Type | DMO                    | DMO Field Name                   |
| ---------------------------------- | ------------------- | ---------------------- | -------------------------------- |
| Account ID                         | reference           | Loyalty Program Member | Account                          |
| Associated Corporate Membership ID | reference           | Loyalty Program Member | Related Corporate Program Member |
| Contact ID                         | reference           | Loyalty Program Member | Party                            |
| Contact ID                         | reference           | Loyalty Program Member | Account Contact                  |
| Created Date                       | reference           | Loyalty Program Member | Created Date                     |
| Enrollment Channel                 | datetime            | Loyalty Program Member | Enrollment Channel               |
| Enrollment Date                    | picklist            | Loyalty Program Member | Enrollment Date                  |
| Loyalty Program Member ID          | date                | Loyalty Program Member |                                  |
| Last Activity Date                 | id                  | Loyalty Program Member | Last Activity Date               |
| Last Modified Date                 | date                | Loyalty Program Member | Last Modified Date               |
| Loyalty Program ID                 | reference           | Loyalty Program Member | Loyalty Program                  |
| Membership End Date                | date                | Loyalty Program Member | Membership Expiration Date       |
| Membership Last Renewal Date       | datetime            | Loyalty Program Member | Last Renewal Date                |
| Membership Number                  | string              | Loyalty Program Member | Membership Number                |
| Member Status                      | picklist            | Loyalty Program Member | Loyalty Program Member Status    |
| Member Type                        | picklist            | Loyalty Program Member | Loyalty Member Type              |
| Referred By ID                     | reference           | Loyalty Program Member | Referred by Member               |
| Statement Frequency                | picklist            | Loyalty Program Member | StatementFrequencyTimeUOM        |
| Statement Last Generated Date      | datetime            | Loyalty Program Member | Statement Last Generated Date    |
