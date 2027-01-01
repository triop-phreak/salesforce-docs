---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35bde5e308eec2e25353e972dd21a2e36ee3221f6dd1f7d34307f13dcb1cfc59
title: "Omnichannel: Configuring Delivery and Pickup Dates"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omnichannel_configuring_deliveryand_pickup_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_configuring_deliveryand_pickup_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2537c89abac8cd14db4cd7cd5a9b303b94a4cfa8ee18ae1321e4a7f4f46f937
description: Configure delivery and pickup dates to provide customers with the ability to select delivery options in the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Omnichannel: Configuring Delivery and Pickup Dates

Configure delivery and pickup dates to provide customers with the ability to select delivery options in the Point of Sale (POS) app.

The POS app provides an option to capture delivery and pickup information (dates, person of contact, and so on) at the item level. Point of Sale supports three methods for configuring delivery dates on the POS app: manual CMS configuration and defaults provided by Point of Sale backend (30-day window frame excluding Sundays).

## Prerequisistes

- Modern POS App Build: 9.4.1 or later
- Platform Support: iPad
- Offline Support: no

## Omnichannel: Configuring Delivery and Pickup Dates CMS Configuration and Setup

Specify delivery and pickup dates for orders so customers can select their preferred dates in the Point of Sale (POS) app.

### Enabling Omnichannel Fulfillment Settings

1. In CMS, go to **Store Management \\> Store Settings \\> Store Fulfillment**.
2. Under **Omni Settings**, select the pencil to show the window.
3. Turn on **Enable omni fulfillment options V2**.
4. To configure delivery options:
    1. Turn on **Ship to Home**
    2. Check **Ask for delivery date**
5. To configure pickup options:
    1. Turn on **Pickup Later**.
    2. Under **Default Fulfill From Location**, select "**Current Store**".

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: Only "Pickup Later" items with a default fulfillment location of "Current Store" will ask for dates on the POS app. If the default fulfillment location is "Auto Route", it is assumed that the date is unknown and the merchant will contact the customer if the item is shipped to the store.

### Configuring Delivery and Pickup Dates in CMS

Set delivery and pickup dates in CMS. If not set, defaults will be provided by Retail Cloud Backend (30-day window frame excluding Sundays). For configuring dates via customization, skip to [Configuring Delivery & Pickup Dates via Custom Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_and_pickup_date_overview.htm&release=264.0.0&type=5 "Configure Delivery and Pickup Dates for Omnichannel in Point of Sale.").

1. In CMS, go to **Advanced \\> Date Picker Configuration**.
2. Select **Create** in the upper right corner of the screen.
3. Under **General Settings**, configure the settings:
    1. **Configuration Type**: Configure the setting for either delivery or pickup orders.
    2. N**umber of Future Days Selectable**: Enter how many calendar days out the delivery date can be selected with a default set to 30 days.
    3. **Days After Current Date Until Available for Selection**: Enter how many calendar days after the current date can the delivery date be selected.
    4. **Days of the Week**: Select days of the week that are available for deliveries with a default set to Monday, Tuesday, Wednesday, Thursday, and Friday.
4. Under **Time Windows**, configure the time range(s).
5. Under **Days to Omit**, select dates that aren't available for delivery. For example New Years (01/01/2023)

### Configuring Delivery and Pickup Dates via SPI

For details on how to retrieve delivery and pickup dates via SPI, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_retrieving_delivery_spi.htm&language=en_US).

### Configuring Delivery and Pickup Dates via Custom Integration

Historic merchants have relied on Point of Sale backend to customize delivery and pickup dates. Reach out to Salesforce Customer Support for more information on this approach. This is only supported for NetSuite.

### POS App Flow

For details on the app flow for selecting delivery and pickup dates in a cart, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_and_pickup_date_overview.htm&release=264.0.0&type=5 "Configure Delivery and Pickup Dates for Omnichannel in Point of Sale.").

## Delivery and Pickup Dates Configuration Known Issues and Restrictions

Understand how Point of Sale sets delivery dates on the app.

### Order of Precedence

As mentioned in the [Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_configuring_deliveryand_pickup_dates.htm&release=264.0.0&type=5 "Configure delivery and pickup dates to provide customers with the ability to select delivery options in the Point of Sale (POS) app."), Point of Sale has two ways to set delivery dates on the POS app: by hand and by default.

The selectable dates that the POS app date picker uses in order of precedence are:

- Manual Configuration via Date Picker Configuration
- Point of Sale backend Defaults