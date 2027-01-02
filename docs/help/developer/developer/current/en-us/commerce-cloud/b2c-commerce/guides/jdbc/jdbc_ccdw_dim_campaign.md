---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 907712b1b9ea6893358b1d7d0c8afa832dbf5226bb146a01b127deee193c53e4
title: ccdw_dim_campaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_campaign.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_campaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5585432d30a91008d669a54579385495f7a40242fcf88aadc0b926292acb00ef
products:
  - B2C Commerce
---
# ccdw_dim_campaign

This table describes various marketing campaigns.

| Column Alias       | Data Type | Key    | Description                                                                            | Index? |
| ------------------ | --------- | ------ | -------------------------------------------------------------------------------------- | ------ |
| `campaign_id (PK)` | INTEGER   | **PK** | Unique identifier for a campaign.                                                      | Yes    |
| `ncampaign_id`     | VARCHAR   |        | Natural key of the campaign, representing the ID of the campaign in the source system. | Yes    |
| `description`      | VARCHAR   |        | Description of the campaign.                                                           | No     |
| `is_continuous`    | BOOLEAN   |        | Boolean indicating if the campaign is continuous.                                      | No     |
| `valid_from`       | TIMESTAMP |        | Start date and time when the campaign is valid.                                        | No     |
| `valid_to`         | TIMESTAMP |        | End date and time when the campaign is valid.                                          | No     |


