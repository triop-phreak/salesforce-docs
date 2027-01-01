---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ded65aa845e659475e60d0546470ff6e973c9b667087a0f76d815d8d8a88c45
title: Enable the Multiple Topics for Shifts Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_multiple_topics_for_shifts_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_multiple_topics_for_shifts_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc511b424ef1c2cd86dcb8b64d13714718c9c7ecf4f394e4aed9932c022faaa9
description: To add one or more topics to a shift, enable the Multiple Topics for Shifts setting. After you enable this setting, you can’t disable it.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable the Multiple Topics for Shifts Setting

To add one or more topics to a shift, enable the Multiple Topics for Shifts setting. After you enable this setting, you can’t disable it.

### Required Editions

Before you enable Multiple Topics for Shifts, complete the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&release=264.0.0&type=5 "The Multiple Topics for Shifts feature uses the Shift Work Topic junction object to manage topics supported by shifts. Salesforce Scheduler flows and APIs also use this junction object. Before you enable the Multiple Topics for Shifts setting, migrate information related to supported topics from shift records to shift work topic records and clear the existing work type and work type data.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. Enable **Multiple Topics for Shifts**.