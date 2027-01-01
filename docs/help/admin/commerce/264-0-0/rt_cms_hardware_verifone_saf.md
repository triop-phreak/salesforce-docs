---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d2bb5deb7b078ae1de3126dfae9104d370cc694586b468ed0531c75eb1b6a93
title: Set Up Verifone Store and Forward (SAF)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_verifone_saf.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_saf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50786044eb0a3784f2fd4c01e97b77cc792fa5969c6652261fdc3559fe6504f3
description: Configure Verifone Store and Forward (SAF) so the Point of Sale (POS) app keeps processing credit card transactions if the network isn't working.
products:
  - Commerce
release: "264"
---
# Set Up Verifone Store and Forward (SAF)

Configure Verifone Store and Forward (SAF) so the Point of Sale (POS) app keeps processing credit card transactions if the network isn't working.

## Prerequisites

- Modern POS App Build: 9.5.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: yes

## Setup and Configure Verifone SAF Settings in Point of Sale CMS

Enable Store and Forward (SAF) for Verifone in Point of Sale CMS to store payments if your terminal loses connectivity.

### Configure Verifone Settings

The table displays the recommended settings and configurations for enabling SAF.

To set the table values on the terminal manually:

1. Press 1+5+9 at the same time, x2 to open SysMode
2. Supervisor
3. Enter password
4. Administration
5. Config Editor
6. config.usr1
7. \[perm\] > Add \[perm\] value yes
8. Enter name of setting
9. Enter setting value

  
| Setting | Description | Default |
| --- | --- | --- |
| SAFENABLED | Enables SAF. Enter 0 for False, 1 for True | 1 |
| TOTALFLOORLIMIT | Total value of payments allowed during SAF session. Value is set in minor units, that is, 25000 = $250.00 | 0 |
| TRANSACTIONFLOORLIMIT | Maximum dollar amount allowed per SAF payment. Value is set in minor units | 0 |
| SAFPINGINTERVAL | Number of minutes between which the device pings the gateway to go online | 2 |
| SAFPOSTINTERVAL | Time interval, in minutes, between individual SAF payment uploads from terminal to the host after going online | 5 |
| SAFPURGEDAYS | Number of days in which SAF payment stays on a terminal and attempts to sync to the host. Payments past this date will be deleted from the terminal | 15 |
| SAFTHROTTLINGENABLE | Enables SAF throttling. Enter 0 for False. 1 for True | 0 |
| SAFTHROTTLINGINTERVAL | Terminal creates a unique delay per device based on this setting and serial number to attempt to reconnect to the host | 250 |
| ALLOWOFFLINETRANTOGOWITHONLINE | Controls ability to post offline transactions while performing online transactions; enter 0 for False, 1 for True | 0 |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip We recommend that merchants configure a shorter SAFPOSTINTERVAL such that orders can sync quicker after reestablishing an online connection.

### Configure Payment Gateway

1. In Point of Sale CMS, go to **Integrations > Payment Gateways**.
2. Under **Store and Forward (SAF) Settings**, enter the total poll time in days. With this setting, the POS app keeps any orders for the specified amount of days. During this time, it'll keep checking for final payment confirmations. If an order isn't paid within that time, it'll be sent to the payment server with an "**SAF\_UNKNOWN**" status. It is recommended that this value match the "**SAFPURGEDAYS**" [Verifone settings](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_saf.htm&release=264.0.0&type=5 "Configure Verifone Store and Forward (SAF) so the Point of Sale (POS) app keeps processing credit card transactions if the network isn't working.").

### ![Set the SAF settings in the Payment Gateway section of Store Management.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_payment_gateway_cms.png)Configure Offline Limits

1. In Point of Sale CMS, go to **Store Management > Offline Configuration**.
2. Under **Maximum Allowances**, configure these settings:
    1. **Transaction amount**: Recommended that the value entered here matches the Verifone setting, "**TRANSACTIONFLOORLIMIT**"
    2. **Session Transaction amount**: Recommended that the value entered here matches the Verifone setting, "**TOTALFLOORLIMIT**"
    3. **Daily transactions amount**![Set the Maximum Allowances for offline transactions in the Offline Configuration section of Store Management.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_saf_offline_config_cms.png)

## Verifone SAF Flow in POS App

Process payments and refunds at the terminal, even without an internet connection, in the Point of Sale (POS) App.

### Payment Lifecycle Flow

Payment and refund initiation follows the same process as online transactions. Transactions are approved or rejected at the terminal. They are stored for a short time and will be synchronized later after the internet connection is fixed.

Simultaneously, the POS system submits the offline order and stores it locally on the register. After network connectivity is restored, the POS system verifies that the SAF payment has been successfully synchronized with the host. This verification can occur in two ways:

- Automatic Verification: After a successful credit card payment, the POS system automatically initiates the verification process.
- Manual Verification: Users have the option to manually select transactions for verification and synchronization through the "Pending Orders" deep link. After all SAF transactions in an order have been successfully verified, the order will be synchronized with the PS backend.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important SAF payments shall be verified with the original terminal it was placed on. Otherwise, if a register connects with a different terminal, SAF orders are synced without final verification status.

### Pending Order Screen Enhancements

SAF orders show up on the screen. While in online mode, users can manually select orders for SAF verification and synchronization. After an order has been successfully verified, it'll be automatically synchronized with the PS backend. If the verification status isn't finalized, the order will remain on the device.

For immediate synchronization, users can use "Force Sync", which sends all orders to the Point of Sale backend regardless of their final SAF verification status. These transactions will be marked with a status of "SAF\_UNKNOWN".

![The Pending Orders screen on the POS app that shows all pending orders and the Force Sync button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_saf_pos_flow.png)

## Verifone SAF Risks

Monitor Store and Forward (SAF) statuses to reconcile payments and refunds, and to avoid preventing Point of Sale customers from receiving their refunds. Locally approved offline transactions aren’t always approved after syncing with the online host.

### New Payment Statuses

We've introduced new payment statuses to address these scenarios:

- **SAF\_DECLINED**: Status applies to payments that were locally approved offline but were declined if processed online.
- **SAF\_UNKNOWN**: Status is used for payments that were locally approved offline, but their online status is currently unknown.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Orders with the previous status are ineligible for referenced refunds.

### New Refund Statuses

Similarly, for refunds, we've introduced new statuses to account for offline and online variations:

- **REFUND\_DECLINED**: Status pertains to refunds that were locally approved offline but were declined if processed online,
- **REFUND\_UNKNOWN**: Status is used for refunds that were locally approved offline, but their online status is currently unknown

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Orders with the previous statuses shall be manually reviewed and reconciled. In some cases, these scenarios can result in preventing the customer from receiving their refund.