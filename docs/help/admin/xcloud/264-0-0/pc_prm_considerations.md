---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e2bcc85543b24af8512c66c32c83ec1aa46b96065c4893192ed8599b159460
title: Partner Connect Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8caed3a66f48265cf0e296fe0cced976c7263e44ba1a7b4c2e86afbd3b7d1d17
description: Review considerations about Partner Connect support and setup.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Connect Considerations

Review considerations about Partner Connect support and setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

- Vendor org users can’t export records from the vendor’s partner site to the partner org. Only partner users can export records.
- Sometimes you’re required to adjust your object and field settings to prepare objects for integration across orgs. To make sure you’re able to make any required adjustments, review the setup prerequisites.
- Record updates sync between vendor and partner orgs with a maximum sync interval of 15 minutes. While updates sometimes occur sooner, plan for up to 15 minutes for changes to reflect across organizations.
- After initial setup, vendor admins can configure whether objects are only shared or synced bidirectionally by editing the object connection flow in Flow Builder. This customization provides more granular control than the default configuration.