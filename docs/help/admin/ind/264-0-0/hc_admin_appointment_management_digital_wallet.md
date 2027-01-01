---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1cc5ddadf570417bdea52e4b5419ea2bc7a11400377e97d95fab63eca970366
title: Digital Wallet for Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_digital_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_digital_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5658df019233b19b09b1397c9c29572526ff7185ccfa72eec4bbac972ea8905
description: Gain real-time visibility into your intelligent appointment management API consumption by using Digital Wallet. By integrating with Data 360, it offers visibility into entitlement usage and operational limits to help you avoid overages. The Digital Wallet tracks billable usage for appointment management tasks such as booking, updating, and canceling appointments.
products:
  - Health
release: "264"
---
# Digital Wallet for Appointment Management

Gain real-time visibility into your intelligent appointment management API consumption by using Digital Wallet. By integrating with Data 360, it offers visibility into entitlement usage and operational limits to help you avoid overages. The Digital Wallet tracks billable usage for appointment management tasks such as booking, updating, and canceling appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Licenses and Permissions

To use Digital Wallet for Health, your org must have the Health Cloud and Data Cloud add-on licenses.

Users gain access to the features through a specific combination of user permissions, permission sets, and licenses. To learn more about these permissions and licenses, see [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&language=en_US).

## View Health Cloud API Consumption

The Digital Wallet Consumption Cards tab provides consumption information for monitoring and observing usage trends over time. It uses Data 360 core features to collect usage data from various services, process it in near real-time, and store the consumption records as data lake objects (DLOs). This architecture helps Digital Wallet provide granular, unified tracking and metering of consumption-based products, including Data 360, Agentforce, and more. The Flex Credits consumption card shows specific details about consumption related to appointment management API usage.

To learn more about how to view and track usage in Digital Wallet, see [Monitor Usage for Consumption-Based Products in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Because the Consumption Insights page must sync information from multiple sources, there can be missing data or delays in showing data in the bar charts and other insights on this page. It’s recommended that you use the credit and capacity consumption data on the homepage as the latest snapshot of the data in the system. However, if the information in Digital Wallet differs from your invoice, your monthly statement is the definitive source of truth for consumption details.

## Tracked API Usage Types

Health Cloud API consumption is tracked for these usage types:

- Book Appointment
- Update Appointment
- Cancel Appointment
- Get Slots
- Get Resources

On the Flex Credits consumption card, you can view a rolled-up summary of the total consumption, or view the usage details for each individual usage type.

#### See Also

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [View Consumption by Type, Org, and Time Period in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm&language=en_US)