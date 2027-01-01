---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97e847b6fb67553f57d3eafd626ed2577ccf7fe61ab9e48ed393471534bc5acf
title: Automate Resource Assignment with Bulk Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_shift_sched_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_shift_sched_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84b9a82677368c3b91e223d84533281aa11d2e75bec68cb2b0a68a4a864260b
description: The scheduling tools—Get Candidates, Batch Assign, and Mass Shift Update—help planners assign the right workers where and when they're needed.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Automate Resource Assignment with Bulk Tools

The scheduling tools—Get Candidates, Batch Assign, and Mass Shift Update—help planners assign the right workers where and when they're needed.

## Assign in Bulk with Mass Shift Update

Define criteria to select a batch of shifts and assign workers, update shift statuses, or both.

1. Open **Shifts** from the App Launcher.
2. In either the schedule or table view, click **Mass Shift Update**.
3. Select an action. You can update shift status, assign shifts, or both.
4. Define criteria that select which shifts to modify. Specify a date range, service territories, and job profiles. If you want to change shift status, specify which status to change and the status to update it to.
    
    You can select shifts within a 90-day timespan. We recommend that you select fewer than 50,000 shifts at once. It can take a few hours to assign and update status on that many shifts.
5. Start the update process.

We create a Shift Scheduling Operation record that tracks progress. To learn if the update process is completed, open the Shift Scheduling Operation record. The record shows information about the process and its status, together with how many shifts were considered, how many were successfully processed, and how many failed.

## Batch Assign Workers to Shifts

Save time and unlock worker capacity with Batch Assign. Assign up to 200 shifts to workers who are the best match based on your scheduling rules and objectives.

1. Open **Shifts** from the App Launcher.
2. Select a list view from the list view dropdown, and select **Table View**.
3. Select up to three months of shifts to batch assign at one time. If you want to assign more than 200 shifts, use Mass Shift Update.
4. Click **Assign**, then click **Assign Shifts**.

## Assign a Worker with Get Candidates

To quickly create and assign an overtime shift or swap shift assignments when a worker calls in sick, use Get Candidates. Get Candidates helps you quickly find a candidate who is best matched to work on an individual shift.

1. Open **Shifts** from the App Launcher.
2. Select a list view from the list view dropdown.
3. Set the display to the **Schedule** view.
4. Hover over the shift you'd like to assign, and click **Get Candidates**.
    
    We sort the list of candidates according to how well they meet your scheduling objectives. When you have multiple objectives defined, grades for each objective are weighted equally.
    
    If a candidate has a grade of None, it means that your scheduling objectives aren't relevant. For example, the candidate's grade is None when they don't have a service resource preference defined and you have a preference objective set. Or if you have an objective that balances shift assignments, None means that all candidates have the same number of shifts assigned.
5. After reviewing each candidate's score, select the worker you'd like to assign the shift to.
6. Click **Submit**.

## Resolve Scheduling Friction by Troubleshooting Logic

Learn what to check when you see unexpected scheduling results—for example, if shifts remain unassigned when eligible candidates are available.

First, make sure you completed the steps in [Set Up Your System and Core Configuration](https://help.salesforce.com/s/articleView?id=xcloud.shifts_prepare_shift_sched.htm&release=264.0.0&type=5 "Configure core objects, permission sets, skill sets, and scheduling logic to align system automation with your operational requirements."). Then consider these possibilities when a worker isn't assigned to a shift as you expect.

- Verify that the worker has an associated, active service resource. Worker users require the Shift Scheduling Agent or Workforce Management Worker permission set.
- Check the service territory associated with the shift. The Match Territory rule considers only those workers whose service territory membership matches the shift's service territory. Review Service Territory Member records in the related list on the service territory or the service resource.
    
    When you assign service resources to one or more service territories, we create these Service Territory Member records. The records represent service resources who are available to work in that territory and when. If the record doesn't reference operating hours, scheduling uses the service territory's operating hours to define when a worker is available to work.
- (Frontline Workforce Management only) If you've defined a Match Queues rule, verify that the worker user for the service resource is a member of all queues mapped to the shift's job profile. When you set up scheduling, you map each job profile to one or more queues. Scheduling looks at the shift's job profile and finds worker users who are members of all queues that are mapped to the job profile.
- If you've defined a Match Skills rule, check that the service resource has all the same skills as the skill requirements on the shift's job profile. Check that end dates on skills haven't yet occurred.
    
    Scheduling doesn't consider skill levels. If you want to schedule using skill levels, create a separate skill for each level.
- Check if you have an Availability rule. An Availability rule eliminates candidates who have other shift assignments, who are absent, or whose operating hours in their primary or secondary territories don't cover the shift hours.
    
    If a service resource isn't a candidate as you'd expect, verify that the worker doesn't have other assigned shifts or absences at the time of the shift. Also review the operating hours, service territory, and service territory membership configurations.
    
    - Each service resource requires a primary service territory membership. Check if the service territory membership covers the entire duration of the shift.
    - If a worker has operating hours that differ from your location's hours, define operating hours on their service resource record. Operating hours on a service territory membership override what's defined on the service territory.
    - Check that the shift duration is fully within the operating hours on the service territory or service territory membership. Make sure that time zone translations align. To troubleshoot, widen the resource's operating hours temporarily.
- If you've defined a Work Limit or Limit Non-Standard Shifts scheduling rule, check that all service resource or service territory records have a valid scheduling constraint. A value of zero can cause unreliable results. If a constraint doesn't apply, leave the limit empty or set it to an unreachable number. A constraint on a service resource overrides what's defined on a service territory.

#### See Also

- [Create Shifts in Bulk from a Capacity Plan](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shifts_bulk.htm&release=264.0.0&type=5 "In Frontline Workforce Management, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one by one and tracking how many you still need.")