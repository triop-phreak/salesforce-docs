---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61e7ec3dc3765e07c8a45c8d976706b9f1670848dd93932f7db8b3a99d88b123
title: Considerations for the C360 Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_c360sdm_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405d610300f3cbcc946a53664ad126d37f3e1bde5e42d2e137f15e0bb14b1778
description: Note the considerations and requirements to work with the C360 Semantic Model.
products:
  - Data 360
release: "264"
---
# Considerations for the C360 Semantic Model

Note the considerations and requirements to work with the C360 Semantic Model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

## Considerations and Requirements

Note these guidelines for using the C360 Semantic Model.

- The C360 Semantic Model is automatically installed in your default data space, and you can install it in any additional Data 360 data space. If you have multiple data spaces for different aspects of your business, you can repeat the installation for each data space where you want to include the model.
- You need Data Cloud Architect permissions to install the app.
- You need Data 360 and the Tableau Semantic Layer enabled and set up in your org.
- The admin user needs access to the DMOs that are included in the C360 Semantic Model.
- While you aren’t required to map all of the underlying DMOs, you can only get insights from mapped DMOs.
- As part of the setup process, if your team will be using Tableau Agent data analysis, use Q&A Calibration to evaluate, adjust, and verify agent responses.

#### See Also

- [Manage Data Objects in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_objects_manage.htm&release=264.0.0&type=5 "A data object includes ‌attributes and fields. You can add, edit, and delete a semantic model’s data objects.")
- [Tune the C360 Semantic Model for AI Readiness](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_tune.htm&release=264.0.0&type=5 "Before rolling out Tableau Next assets to your team, first calibrate Tableau Agent responses with verified questions and business preferences.")