---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 487759c8eb95f53eb510d3e22acaefd31c8f450e811bb43039069e48112912ab
title: POS App Register & Hardware Vitals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_register_hardware_vitals.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_register_hardware_vitals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc97becdec7bb40cfca00734a8177d2fdb995f69ed7d308e399ccb816fdcec7
description: Monitor the status of individual registers, store connections, and offline readiness using the Point of Sale (POS) Vitals feature.
products:
  - Commerce
release: "264"
---
# POS App Register & Hardware Vitals

Monitor the status of individual registers, store connections, and offline readiness using the Point of Sale (POS) Vitals feature.

Prerequisites:

- Modern POS App Build: 5.10.3 and later
- Platform Support: iPhone & iPad
- Offline Support: yes

The POS Vitals feature offers a comprehensive overview of registers and store operations. It lists all registers configured for each store, offering real-time overview and detailed vital statistics. The POS app sends vital information to the system every five minutes.

After the POS app is rolled out to the stores, log in to Point of Sale CMS.

1. Go to **Store Management > Registers**.
2. Select the ‌store from the dropdown.![The Registers screen of the Store Management section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_registers_stores.png)

## View POS App Vitals Information

Show the status of each register per store along with the current dollar value of transactions going through the register for the day in Point of Sale CMS.

### High-Level Vitals Information

Register vitals data is retained for one year. You can't see Register Vitals because the register never sent a message to Salesforce’s Backend. You can also see Register Vitals because the last message from the register was more than one year old.

![Register Vitals information shwoing in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_high_level_vitals_info.png)

### Detailed Level Vitals Information

At the detailed level, we provide extensive information on each register's vital, peripheral connectivity, and offline data.

1. Under POS Vitals (to the right of the store), select **View**.
2. Configure the date filter.
3. Select **Search**.
4. Under **Log Details** (to the right of the register event), select **View Details**.![The log details screen of the Reports section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_detail_level_vitals.png)

### General Information

![Genreal Register Information showing in Retail Clould CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_general_information.png)

### Register Connectivity

This reports if the register communicated with Point of Sale.

![See Register Connectivity reports in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_register_connectivity.png)

### Peripheral Connectivity

![The Perripheral Connectivity report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_peripheral_connectivity.png)

Vitals also provides detailed information related to connectivity issues, if any, with each peripheral.

![Connectivity issue reports about payment terminals shwoing in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_payment_terminal_report.png)![Information about scanner connectivity issues in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_scanner_connectivity.png)![Cash Drawer Connectivity Issues report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_cashdrawer_report.png)

### Offline Data

We also provide details on offline activity and any orders that are pending sync with Point of Sale.

![Offline orders pending and a list of offline tax feeds showing in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_offline_data_pending.png)![An Offline Store Credentials Feed report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_sore_creds_offline.png)![The Offline Product Delta Feed in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_offline_delta_feed.png)![The Offline Promotion Feed in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_offline_promo_feed.png)

## Export Point of Sale App Vitals

Export vitals data to Point of Sale using webhooks.

After being received by Point of Sale's backend, events are posted to the merchant-specified API endpoint. The JSON payload includes a snapshot of vitals (all captured metrics) and register metadata, such as the capture date and time, for the specific register on the current schedule for publishing vitals to Point of Sale.

1. Go to **Store Management > Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**Webhook**".
4. Under **Endpoint Name**, select "**POS\_Vitals**".
5. Configure the rest of the fields.
6. Save your changes. ![Configure CMS for the POS Vitals Webhook endpoint.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_pos_app_vitals_export_webhooks.png)