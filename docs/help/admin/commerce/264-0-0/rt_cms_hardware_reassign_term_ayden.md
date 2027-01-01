---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 563d99518645ded494d149020c4e7e2cca02dc1e3126c70a0242a1b79b1bdb81
title: Reassign Payment Terminals to a Different Store in Adyen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_reassign_term_ayden.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_reassign_term_ayden.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b478a96508446f9499f5e2ee19a980cbfb394529a215f2cbbd598c604c824aac
description: Reassign a payment terminal to a different store in the Retaio Cloud Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Reassign Payment Terminals to a Different Store in Adyen

Reassign a payment terminal to a different store in the Retaio Cloud Point of Sale (POS) app.

To assign or reassigning Terminals to Store Under Same Account:

1. Go [here](https://ca-live.adyen.com/ca/ca/login.shtml) to access the Adyen console.
2. Select **Test** if your terminal is assigned to the test account.
3. Go to **POS > Terminals**.
4. If this is a new unboarded terminal, you will find it in the **Inventory** tab in the Adyen console.
5. Select **Reassign**.![The Reassign button in the Point of sale section of the Ayden portal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_reassign_pos.png)
6. If this is a boarded terminal assigned to a store, you will find it in the **In-Store** tab in the Adyen console. Select the terminal and select **Reassign**.![The Reassign button in the In-Store section of the Ayden portal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_reassign_instore.png)
7. You'll be shown a warning message that reassigning the terminal won't be immediate and will only happen after the terminal has been synchronized to the latest configuration.
8. Reassign to the **Store** option. ![The Reassign terminals to... option in the Ayden portal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_reassign_store_ayden.png)
9. Start typing in the store code (not the store address) you want to assign to (this can be a different store for the same merchant or a different store for a different merchant under the same parent account) and select the store. You can find the store code by going to **Point of Sale** tab and selecting the store option in the dropdown.
10. Select **Reassign** on the confirmation.![The Confirm Reassign message in the Ayden Portal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_confirm_reassign_ayden.png)
11. If you want this to happen immediately, select the **Force Reassign** option if available.
12. Go to the admin menu at **Terminal > Config > Update**.
13. This reboots the terminal. Select **5** and **O** on the terminal to validate that the store ID is updated to match the latest assignment.