---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2ee03d4c018344f208e9cac9cd9cb7e2bfded171d20da60c917de09127d9353
title: Usage Management Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-usage-management-metadata.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-usage-management-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b183cb9118e3bed125e14174a26d74f73a5abdb09f68109d3021da88e8e06e
products:
  - Revenue Cloud
---

# Usage Management Metadata

This table provides the metadata deployment reference for Usage Management in Revenue Cloud, including setup paths and configuration details.

|Type|Label|Setup Path|Details|
|----|-----|----------|-------|
|Setup|Context Service|Context Service > Context Service Settings|Enable|
|Setup|Rate Management|Setup > Usage Management > Usage Management Settings|Enable Rate Management.|
|Setup|Rating Setup|Setup > Usage Management > Rate Management Setup|Rating Waterfall -> Enable / Disable based on preference. Rating Waterfall Persistence -> Enable / Disable based on preference.|
|Permission Sets|Rate Management: Admin|Setup > Users > Permission Sets| |
|Permission Sets|Rate Management: Design Time User|Setup > Users > Permission Sets| |
|Permission Sets|Rate Management: Manager|Setup > Users > Permission Sets| |
|Permission Sets|Rate Management Run Time User|Setup > Users > Permission Sets| |
|Decision Table Definition|Binding Object Rate Adjustment Resolution Entries|Setup > Decision Tables| |
|Decision Table Definition|Binding Object Rate Card Entry Resolution Entries|Setup > Decision Tables| |
|Decision Table Definition|Rate Card Entry Resolution Entries 2|Setup > Decision Tables| |
|Decision Table Definition|Rate Adjustment by Attribute Resolution Entries|Setup > Decision Tables| |
|Decision Table Definition|Rate Adjustment by Tier Resolution Entries|Setup > Decision Tables| |
|Decision Table Definition|Pricebook Rate Card Entries|Setup > Decision Tables| |
|Decision Table Definition|Binding Object Volume-based Rate Adjustment|Setup > Decision Tables| |
|Decision Table Definition|Binding Object Rate|Setup > Decision Tables| |
|Decision Table Definition|Binding Object Tier-based Rate Adjustment|Setup > Decision Tables| |
|Decision Table Definition|Binding Object Rate Card Entry|Setup > Decision Tables| |
|Decision Table Definition|Asset Volume-based Rate Adjustment|Setup > Decision Tables| |
|Decision Table Definition|Asset Rate|Setup > Decision Tables| |
|Decision Table Definition|Asset Rate Card Entry|Setup > Decision Tables| |
|Decision Table Definition|Asset Tier-based Rate Adjustment|Setup > Decision Tables| |
|Decision Table Definition|Attribute-based Rate Adjustment by Rate Card Entry ID|Setup > Decision Tables| |
|Decision Table Definition|Volume-based Rate Adjustment by Rate Card Entry ID|Setup > Decision Tables| |
|Decision Table Definition|Tier-based Rate Adjustment by Rate Card Entry ID|Setup > Decision Tables| |
|Decision Table Definition|Rate Adjustment by Attribute Entries 2|Setup > Decision Tables| |
|Decision Table Definition|Rate Adjustment by Tier Entries 2|Setup > Decision Tables| |
|Decision Table Definition|Rate Adjustment by Volume Entries 2|Setup > Decision Tables| |
|Decision Table Definition|Rate Card Entries 2|Setup > Decision Tables| |
|Flow|Call Rating Service|Setup > Flows| |
|Flow|Call Entitlement Refresh Service|Setup > Flows| |
|Flow|Create Summary|Setup > Flows| |
|Flow|Generate Liable Summary|Setup > Flows| |
|Flow|Generate Usage Rateable Summary|Setup > Flows| |
|Flow|Generate Usage Summary|Setup > Flows| |
|Flow|Orchestrate Usage Management|Setup > Flows| |
|Data Processing Engine|Create Liable Summary Template|Setup > Data Processing Engine| |
|Data Processing Engine|Create Usage Summary Template|Setup > Data Processing Engine| |

