---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdca8112ee392a2c76b419cb82cde4e8ce9ff680bc4fab2fbd6d2375b4edef7e
title: Share Fulfillments with Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_share_fulfillments_with_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_share_fulfillments_with_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70f9f37dcb2a06bb6a9c4d68f0cdbba8e35c23349a99e8f6b1efc350fdccaaed
description: Giving guest users access to fulfillments permits them to execute the catalog items related to that fulfillment.
products:
  - Service Cloud
release: "264"
---
# Share Fulfillments with Guest Users

Giving guest users access to fulfillments permits them to execute the catalog items related to that fulfillment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This task applies only to fulfillments based on autolaunched flows or orchestration flows.

1. From Setup, in the Quick Find box, enter Sites, and under Digital Experiences, select **All Sites**.
2. Next to the site you want to access, click **Builder**.
3. In Experience Builder, click Settings and select **General**.
4. Under Guest User Profile, click the profile name.
5. Select **Flow Access**, and then click **Edit**.
6. Add the fulfillment you want to share to the list of flows for this user, and then save your work.

#### See Also

- [_Salesforce Help_: Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&type=5&language=en_US)