---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec0dd30920dee9aea9b6d3ab99fa772b6ded737f12c7be8a84e8f3a095250871
title: Schedule Reminders to Update Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/user_reminder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.user_reminder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17417d2664204355face69ad74820b2588ef3250d00b78489cb11b787b96380a
description: To ensure that your team is keeping their opportunities up to date, create an email containing a report of your team’s open opportunities. Schedule automatic reminder emails to your direct reports.
products:
  - Sales Cloud
release: "264"
---
# Schedule Reminders to Update Opportunities

To ensure that your team is keeping their opportunities up to date, create an email containing a report of your team’s open opportunities. Schedule automatic reminder emails to your direct reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, schedule a weekly report of all the opportunities for the current fiscal quarter owned by anyone on the team. Have the report distributed to everyone on the team.

1. Make sure that opportunity update reminders are enabled in Setup.
2. In your personal settings, use the Quick Find box to find **My Update Reminder**.
3. To start sending reminders after you save the settings, check **Active**.
4. Enter a sender name and address.
5. Choose recipients.
6. Enter any other recipients in the CC field. Separate email addresses with commas, semicolons, spaces, or new lines.
7. Enter a subject and message for the reminders.
8. Schedule the frequency.
9. Select To include all open opportunities that have a closing date within 90 days before the specified close date, select **Include Past Due Opportunities**.
    
    For example, suppose that in your org you use a normal fiscal year, and the current quarter started on April 1, 2012. You configure reminders for opportunities closing in the current quarter and then select **Include Past Due Opportunities**. When the reminder is sent on June 15, it includes all opportunities with a close date between April 1 and June 15. It also includes open opportunities with a close date between January 2 and April 1 (there are 91 days in Q1).
10. Include opportunities with dates within that range by selecting a close date.
11. Select fields to include in the reminders.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63802e166">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63802e169">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> Last Login Date </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">Most recent login date of the opportunity owner</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> # of Open Opportunities </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">Total number of opportunities in the report.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> # Not Updated in Last 30 Days </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">Total number of opportunities that haven’t been updated in 30 days.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> Open Opportunity Amount </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">Total of all opportunity amounts in report.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> Total Closed Amount </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">
                  <p>Total closed amount for all opportunities in report.</p>
                  <p style="margin-bottom:0;"><span id="user_reminder__converted_amount"><a name="user_reminder__converted_amount"><!-- --></a>If
                      you use multiple currencies in your org, this amount is converted to the user’s
                      currency. If you use advanced currency management in your org, the conversion is done
                      using dated exchange rates.</span></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e166 "> Last Update Date </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63802e169 ">
                  <p>Most recent date the opportunity owner updated a forecast.</p>
                  <p style="margin-bottom:0;">If you use multiple
                    currencies in your org, this amount is converted to the user’s currency. If you use
                    advanced currency management in your org, the conversion is done using dated exchange
                    rates.</p>
                </td>

              </tr>
            </tbody>
          </table>
12. Click **Save**.
    
    When there are no records to include in a reminder, Salesforce doesn’t send an email. If no email is sent for three consecutive reminders, the scheduled reminder is deactivated. Reminders generally arrive early on the scheduled date. However, depending on your org’s time zone and location, a reminder can arrive 24 hours earlier or later.

#### See Also

- [Considerations for Scheduling Opportunity Update Reminders](https://help.salesforce.com/s/articleView?id=sales.considerations_for_scheduling_reminders_to_update_opportunities.htm&release=264.0.0&type=5 "Review considerations for scheduling opportunity update reminders.")