---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21614e985309fd38cbaf7b73b25a89c69b223459d0c35b847d4c096bbb302b78
title: Enable New Order Save Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/new_order_save_behavior_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.new_order_save_behavior_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c77df0d4bdfdd27153d5004fa21f98146312a281f8480f98ac8ccf2c7968abf1
description: Enable New Order Save Behavior in Salesforce with a release update.
products:
  - Sales Cloud
release: "264"
---
# Enable New Order Save Behavior

Enable New Order Save Behavior in Salesforce with a release update.

1. From Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**.
2. On the Needs Action page, go to the Enable New Order Save Behavior box, and then click **View Updates**.
3. Click **Enable Test Run**.
4. After you enable the new behavior, select **Disable Test Run** to revert to the old order save behavior.

- Packages don't support the New Order Save Behavior release update by default. Package providers can test and configure their packages to support the new behavior.
- If you use a package involving orders, wait for confirmation from your package provider before enabling the release update.
- You can install packages that support the Old Order Save Behavior on subscriber orgs that have enabled the New Order Save Behavior. However, we recommend you to verify that your package works with the new order save behavior.
- Starting Summer ‘21, Salesforce CPQ and Salesforce Billing support both [New Order Save Behavior and Old Order Save Behavior](https://help.salesforce.com/articleView?id=sales.new_order_save_behavior_intro.htm&type=5&language=en_US). Installations of Salesforce CPQ and Salesforce Billing Summer ’21 work on subscriber orgs regardless of the subscriber org’s order save behavior. If Salesforce CPQ and Billing is installed while the New Order Save Behavior release update is enabled, previous versions of Salesforce CPQ and Billing sometimes don’t work correctly.
- Starting Winter ‘25, the New Order Save Behavior is enabled by default in all new customer orgs. However, you can choose to disable it.

#### See Also

- [_Second-Generation Managed Packaging Developer Guide:_ Test and Respond to the New Order Save Behavior](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_order_save_behavior.htm)