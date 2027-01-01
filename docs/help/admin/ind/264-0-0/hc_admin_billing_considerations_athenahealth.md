---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f395c19dfbb9be2a89e747eab8dd5515492ca5b5a173893849d6aef77197b10
title: Billing Considerations for athenahealth Integration in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_billing_considerations_athenahealth.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_billing_considerations_athenahealth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53015991205200ad2f8a67c6ac131aefcb0200c78b935ed928c88a4f9ac0d8e1
description: By using Health Cloud to book and manage appointments in athenahealth, your org generates billable athenahealth API usage. Use of the athenahealth integration impacts consumption in these usage types. Usage is billed each month based on your API consumption.
products:
  - Health
release: "264"
---
# Billing Considerations for athenahealth Integration in Health Cloud

By using Health Cloud to book and manage appointments in athenahealth, your org generates billable athenahealth API usage. Use of the athenahealth integration impacts consumption in these usage types. Usage is billed each month based on your API consumption.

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

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

In Digital Wallet, athenahealth consumption is tracked on the Health Cloud Athena Integrations card.

## athenahealth API Usage

To track athenahealth API usage, your org must have the Health Cloud and Data 360 add-on licenses and the $0 athenahealth Integration SKU. Your org's athenahealth API consumption appears on the Health Cloud Athena Integrations consumption card in Digital Wallet. For the price of each API call, see [Health Cloud athenahealth Integrations](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-appointment-management-book-appointment.html). The price is determined by your contract.

   
| Digital Wallet Consumption Card | Usage Type | Usage Type Description | Notes |
| --- | --- | --- | --- |
| Health Cloud Athena Integrations | Book Appointment | Usage is calculated based on the number of API calls that book an appointment in athenahealth. |   |
| Health Cloud Athena Integrations | Cancel Appointment | Usage is calculated based on the number of API calls that cancel an appointment in athenahealth. |   |
| Health Cloud Athena Integrations | Get Slot Status | Usage is calculated based on the number of API calls that retrieve the status of an appointment slot in athenahealth. |   |
| Health Cloud Athena Integrations | Get Slots | Usage is calculated based on the number of API calls that retrieve available appointment slots in athenahealth. |   |
| Health Cloud Athena Integrations | Patient Access | Usage is calculated based on the number of athenahealth API calls for data-write operations, including patient registration, patient updates, medication refill requests, and patient communication. | All data-write operations are tracked under this one usage type. |

On the Health Cloud Athena Integrations card, you can view a rolled-up summary of total consumption or the usage details for each usage type.

For more information on how usage is billed, refer to your contract or contact your account executive.

## Data 360 Usage

Data 360 features that you use independently of the athenahealth integration have their own billing considerations. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US) and [Flex Credits Usage Types for Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&language=en_US)

## Compare Digital Wallet Usage with Your Invoice

Because the Consumption Insights page syncs information from multiple sources, data in the bar charts and other insights on that page can be missing or delayed. For the latest snapshot, use the consumption data on the Digital Wallet home page. If the information in Digital Wallet differs from your invoice, use your monthly statement as the definitive source for consumption details.

Because of additional caching-related calls, there can be minor differences between reported usage in Digital Wallet and in the athenahealth portal

#### See Also

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [View Consumption by Type, Org, and Time Period in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm&language=en_US)
- [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&language=en_US)