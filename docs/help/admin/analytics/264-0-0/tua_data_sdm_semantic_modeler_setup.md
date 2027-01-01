---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b03f71b431a4f4eba91ae9043e3e2ee7a20ad33a4e91864199b6349a8bf7ef7
title: Set Up Semantic Modeling (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_semantic_modeler_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d078370775ac9d382b0f7cfeaa675e9bf778a11e7a9b15ba181941bac34e230
description: Enable your users to build and refine semantic models through natural language by deploying Semantic Modeling. This setup extends your existing Semantic Modeling configuration with specialized capabilities for semantic modeling.
products:
  - Tableau Next
release: "264"
---
# Set Up Semantic Modeling (Beta)

Enable your users to build and refine semantic models through natural language by deploying Semantic Modeling. This setup extends your existing Semantic Modeling configuration with specialized capabilities for semantic modeling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Semantic Modeling is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Administrative Prerequisites**

From Administration, open **Settings** and turn on the **Semantic Model Curation (Beta)** toggle.

**Deploy the Semantic Modeling Template**

1. From the App Launcher, in the Quick Find box, enter Agentforce Studio, and then select **Agentforce Studio**.
2. Click **New Agent**.
3. Select the **Semantic Modeling** template, and then click **Select**.
4. In the **Name Your Agent** page, enter an **Agent Name**. The **Developer Name** is automatically populated and can be edited if needed.
5. Click **Let’s Go**.
6. The Agentforce Builder opens with the agent configuration. Review the pre-populated **Description** and **Role** fields (these come from the template).
7. In the left sidebar, click **Language** (under Settings) to configure language and tone settings.
8. Click **Save** to save your configuration.
9. Click **Activate** to make the agent available to users.