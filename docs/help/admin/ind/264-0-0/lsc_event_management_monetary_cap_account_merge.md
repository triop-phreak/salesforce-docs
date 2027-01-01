---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ae593953a807417bc502eacd394bbcb42f722ebafb84e7fe6cadc87817328a7
title: Monetary Cap Account Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_monetary_cap_account_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap_account_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d260a4026bb8b403d6cc555d09fce0430d07e2e06b47bd5b80db83054920f06
description: Account Merge processes duplicate accounts that represent the same healthcare professionals by consolidating data into the winning account, and deleting the loser account. Find out about how Event Management uses the Account Merge functionality to calculate monetary limits for participants with overlapping cap data.
products:
  - Life Sciences
release: "264"
---
# Monetary Cap Account Merge

Account Merge processes duplicate accounts that represent the same healthcare professionals by consolidating data into the winning account, and deleting the loser account. Find out about how Event Management uses the Account Merge functionality to calculate monetary limits for participants with overlapping cap data.

For more details, see [Account Merge](https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge.htm&release=264.0.0&type=5 "Merge duplicate accounts to create a single, accurate view of customer data. This brings consistency, and improves business decisions and customer satisfaction.").

The Account Merge functionality uses a consolidation process to merge the winning account and losing accounts that have Provider Activity Goal Measure records for the same activity plan. Goal measures should be of type Event Management Limit and should be associated with an activity plan of type Event Management Limit.

The impact of the merge is as follows.

- The expense and allocation amounts are merged with per-bucket filtering and transferred to the winner’s Provider Activity Goal Measure records.
- The winning account’s total expense amount is a summation of the actual and estimated expense amounts from the winning and losing accounts, via per-bucket filtering. The Expense Participant and the Estimated Expense Participant Allocation records of the winner account are updated with the consolidated numbers.
- All child records of the losing account, such as managed event participants, expenses, and estimated expense allocations, are transferred to the winning account.
- The losing account’s goal measure is deleted.
- The cap data which is stored as JSON in ProviderActivityGoalMeasure.AdditionalInformation now contains expense details from both events.
- The losing account’s participants are still linked to its account but expenses are consolidated into winner’s caps.
- The Expense Participant and Estimated Expense Participant Allocation records are not deleted.

The following table is an example of how Account Merge works for Event Management use cases.

The winning account’s actual expense is USD 300 (Expense Participant record), while the estimated expense is USD 400 (Estimated Expense Participant Allocation record).

The losing account’s actual expense is USD 200 (Expense Participant record), while the estimated expense is USD 600 (Estimated Expense Participant Allocation record).

After Account Merge, the consolidated actual expense in the winning account is USD 500 and the consolidated estimated expense is USD 1000. The total expense, calculated as the maximum of the actual vs estimated plus committed, is USD 1000.

     
|   | PAGM Actual Expense Amount | PAGM Est. Expense Amount | PAGM Total Expense Amount (Max. of A vs E+C) | Expense Participant | Estimated Expense Participant Allocation |
| --- | --- | --- | --- | --- | --- |
| Winning Account | 300 | 400 | 400 | 300 | 400 |
| Losing Account | 200 | 600 | 600 | 200 | 600 |
| After Account Merge | 500 | 1000 | 1000 | No change | No change |

**Account Merge and Currency Conversions**

If the accounts have expenses in the same currency, Account Merge directly sums the estimated, committed, and actual expenses.

If the accounts have different currencies, Account Merge fetches the historical exchange rate for the losing participant account’s expense and converts it to the winning account’s currency, and updates the winner’s total expenses.

The impact of the merge is as follows.

- The losing account’s expenses are converted to the winning account’s currency using the historical transaction rate that existed the day each expense was created.
- The winning account’s total expense amount is a summation of the expense amounts from the winning and losing accounts, and includes the converted amount.
- The cap data, which is stored in Provider Activity Goal Measure's Additional Information field, also contains the conversion rates for the audit trail.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.")
- [Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_intro.htm&release=264.0.0&type=5 "Manage and run omni-channel cycle plans and call plans by defining specific strategies for the field representatives’ interactions with healthcare professionals. Use Activity Plans to set targets by object type such as an event, meeting, or email, and measure outcomes to incentivize field representatives to achieve those targets. The entire process follows a structured workflow involving different user roles to create, review, and implement plans effectively.")
- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.")
- [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.")
- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")