---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 023465ec8b074f271ccbd23f678bb9cab4b4706e59dfc493b2acbb19a4e16d1d
title: Predict Purchase Likelihood with the Propensity to Buy Template (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_predictive_model_propensity_to_buy_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_propensity_to_buy_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8c73a342ad8476733a068f6f585208c27981ccfb1e4a85c29d1fd26ffdc8a92
description: Predict which customers are likely to buy a product or category within a specified period by using the Propensity to Buy template in Data 360. This preconfigured setup automatically combines data from standard data model objects (DMOs) to train a model that calculates purchase likelihood. Use the resulting scores to identify high-value customer segments, target campaigns, and trigger automated campaigns, flows, and Agentforce actions downstream.
products:
  - Cross Cloud
release: "264"
---
# Predict Purchase Likelihood with the Propensity to Buy Template (Beta)

Predict which customers are likely to buy a product or category within a specified period by using the Propensity to Buy template in Data 360. This preconfigured setup automatically combines data from standard data model objects (DMOs) to train a model that calculates purchase likelihood. Use the resulting scores to identify high-value customer segments, target campaigns, and trigger automated campaigns, flows, and Agentforce actions downstream.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The Propensity to Buy template is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Data 360.

**When:** This functionality is available starting in August 2026.

**How:** In Data Cloud, from the AI Models tab, click **Add Predictive Model**. Select **Create from Template**, and then select **Propensity to Buy**. Complete the guided setup flow, review the model configuration, and train the model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Before you train a model with this template, verify that you’ve mapped the required fields from standard data model objects (DMOs). To learn more about required field mappings, refer to the Propensity to Buy Template in Salesforce Help.

![Model Builder showing the Propensity to Buy template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_propensity_to_buy.png)