---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d3da5d3a2e9a3e2bf7526be0035cca591114854b5e0e16df19aa469981a2132
title: Capabilities of Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_capabilities_of_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_capabilities_of_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a200fcfa6e167ef9e3b470f613ba6e3c75b40af8d68b6f6dea109e4d564f00
description: Salesforce Scheduler provides the tools to manage the data involved in scheduling appointments. You can also embed appointment scheduling into standard Salesforce workflows, such as leads and referrals, cases, opportunities, and accounts. Salesforce Scheduler also enables your users to book appointments by using Salesforce Lightning Console, Experience Cloud Sites, and your websites.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Capabilities of Salesforce Scheduler

Salesforce Scheduler provides the tools to manage the data involved in scheduling appointments. You can also embed appointment scheduling into standard Salesforce workflows, such as leads and referrals, cases, opportunities, and accounts. Salesforce Scheduler also enables your users to book appointments by using Salesforce Lightning Console, Experience Cloud Sites, and your websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Salesforce Scheduler is available for an extra cost in Lightning Experience.</p>
            <p style="margin-bottom:0;">Asset Scheduling is available for an extra cost in Lightning Experience.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

        </tr>
      </tbody>
    </table>

Here are some of the things that you can do with Salesforce Scheduler.

- Manage your business information such as service territories (work locations), user service resources (employees and contractors who attend customer appointments), assets (rooms and equipment), and work type groups (appointment topics).
- Use fixed working hours for your teams by using operating hours, or provide flexibility and enable your teams to manage their own working hours by using shifts.
- Specify availability based on various factors such as location working hours, appointment topics, customers’ preferred meeting hours, absences, and holidays.
- View appointments on Salesforce calendar by using Event Management.
- Help find the right resources at the right time by managing skills, scheduling policy rules, and settings.
- Ensure equitable distribution of appointments among service resources by using appointment distribution.
- Enable your users to book multiple attendees in a single appointment by using multi-resource scheduling.
- Enable your users to book multiple appointments for a single time slot by using concurrent scheduling.
- Personalize appointment booking experience by using flows, developer resources, or both.
- Enable inbound and outbound appointment scheduling through Salesforce Lightning Console, Experience Cloud Sites, and your websites.
- Share service resource availability by using an invitation URL.

To learn how to show appointments on external calendars by using platform events and to sync Salesforce calendar with external calendars by using Einstein Activity Capture, see [Show Appointments as Events on Salesforce or External Calendars](https://help.salesforce.com/s/articleView?id=platform.ls_event_mgmt_overview.htm&release=264.0.0&type=5 "When you enable the Event Management setting, Salesforce Scheduler writes service resources’ appointments as events on their Salesforce calendar. To write events from Salesforce calendar to external calendars, use a calendar sync tool such as Einstein Activity Capture. If a calendar sync tool doesn’t work for you, enable the Publish Appointments as Platform Events setting to trigger platform events when appointments are created, modified, or deleted in Salesforce Scheduler. Then, subscribe to the new AppointmentSchedulingEvent platform event and use an API to write the platform events to an external calendar.").

See [Extend Salesforce Scheduler with Other Salesforce Products and Platform Features](https://help.salesforce.com/s/articleView?id=platform.ls_complementary_products.htm&release=264.0.0&type=5 "Use other Salesforce products and features, such as email, surveys, notes, calendar integration, and analytics, to extend Salesforce Scheduler functionality.").