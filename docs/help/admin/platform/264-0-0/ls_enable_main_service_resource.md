---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f999efed1991a76933035894ddbe61faae2c548d043ce4d4ee44641467259f0
title: Enable the Main Service Resource Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_main_service_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_main_service_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fca633a20d428c4dca1ababc0f881ae349aa571f02edb9fd493d5ad836be713f
description: To use Omni-Channel service resources with the Agent resource type in Salesforce Scheduler, enable the Main Service Resource setting. When you enable the setting, we recommend that you create only one service resource per user.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable the Main Service Resource Setting

To use Omni-Channel service resources with the Agent resource type in Salesforce Scheduler, enable the Main Service Resource setting. When you enable the setting, we recommend that you create only one service resource per user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Specify a service resource record for each user with a Salesforce Scheduler PSL license as Main.
    
    Salesforce Scheduler considers only the service resource records specified as Main for scheduling appointments
2. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
3. Enable **Main Service Resource**.