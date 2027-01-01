---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7925ccc7305ada126e81b8de14ef63d01fde77526bfc788e154e8a5cd9af6d5d
title: Rule Configuration with Loyalty Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc18f1ccfefaf2e7300b73c1801e371225bee355d062dcb91ee592ab5c45bbd9
description: Create a promotion rule by using the configuration options available on loyalty promotion templates. Use the templates to reward only the members of the loyalty program. You can’t use loyalty promotion templates if the promotion isn’t associated with a loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Rule Configuration with Loyalty Promotion Template

Create a promotion rule by using the configuration options available on loyalty promotion templates. Use the templates to reward only the members of the loyalty program. You can’t use loyalty promotion templates if the promotion isn’t associated with a loyalty program.

Before you use loyalty promotion templates, make sure that the member event is eligible for the promotion and the event has a journal subtype record of the Accrual journal type. After you select a loyalty promotion template, select the member event that the promotion is eligible for.

- **[Accrual Events](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_accrual.htm&release=264.0.0&type=5)**  
    Use the Accrual Events promotion template to offer rewards to members of the company’s loyalty program when they complete an eligible activity. You can add granular conditions that decide the member transactions that are eligible for rewards. For example, if members shopping from the company’s app is an eligible activity, you can add granular conditions to reward members if they buy five items or more from the app.
- **[Engagement Trail](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail.htm&release=264.0.0&type=5)**  
    Use the Engagement Trail promotion template to reward loyalty members for completing activity milestones. Use the default mode to give rewards when they complete a set of activities in any sequence. Use Single Activity Mode to reward members at up to three target levels of a single activity.