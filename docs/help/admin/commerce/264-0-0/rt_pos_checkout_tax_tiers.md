---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce73ac0298b5f03efbd6f0c4bc9b3811bd7e8b17a88a0abfc83c0a768efcc701
title: Requirements for Tiered Taxes for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_tax_tiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tax_tiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e108dcf69cd750b2419d33b99fd0081df962475b4ae7f758e85c6d73add6b7
description: POS App can support tiered taxes for different class of products both in online and offline mode
products:
  - Commerce
release: "264"
---
# Requirements for Tiered Taxes for Point of Sale

POS App can support tiered taxes for different class of products both in online and offline mode

## Tax Feed Upload

Feed requirement depends on the Tax Engine being used. Feed is always required for offline.

  
| Tax Engine | Supports Tiered Taxes | Feed Requirements |
| --- | --- | --- |
| Point of Sale Tax Engine | Yes | Yes |
| Avalara | Yes | No |
| OneSource (Sabrix) | Yes (online only) | No |
| Vertex | No | N/A |

Create a tax feed file by following the spec. See [Tax Rates Feed & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_tax_rates.htm&release=264.0.0&type=5 "Point of Sale has the capability of calculating taxes via its tax engine. This tax engine relies on a tax feed that provides information about various taxes and rates that are applicable to products in different locations. If required, the tax engine can also compute the value-added tax (VAT) components out of a product price that already has VAT built into it for print and reporting purposes."). Look at threshold, cap, effective\_date, end\_date, tier\_tax\_special\_rule, and tier\_tax\_grouping\_rule feed fields in the article for tiered taxes. Run the tax feed file either manually in CMS or it should be scheduled to upload from an SFTP server. See [Manage Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage.htm&release=264.0.0&type=5 "Configure Point of Sale data feeds to manage and schedule the transfer of product, pricing, and inventory data. Managing feeds ensures accurate data synchronization between systems, such as exporting documents in CMS. You can manually run feeds, schedule them for automated updates, and implement multi-region feeds for global operations. You can also monitor feed pipelines and logs to identify and address any issues, and configure and manage export jobs for efficient data delivery.").