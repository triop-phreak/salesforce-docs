---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fba4d3ce6af4af4ce0dc43805e7ed47d04e82db46fefc8c750864f74c9db993
title: Milestone Stop and Resume Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_milestones_timer_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_milestones_timer_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af20c360be9f6d614bb4c9b3a41e61b1d3d1f4cd596d7e2eb357bad2df9a72cc
description: Learn how to start and resume milestones and how milestones work within an entitlement process.
products:
  - Service Cloud
release: "264"
---
# Milestone Stop and Resume Behavior

Learn how to start and resume milestones and how milestones work within an entitlement process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you use milestones and entitlement processes, make sure that the Entitlement Process End Time field is added to the record page layout.

## General Rule for Milestone Timers

The milestone timer stops based on the first action taken to stop it and not the most recent one.

## Stop a Milestone Timer Manually

Support reps can choose to manually stop a record’s milestone timer by selecting either **Is Stopped** or **Incident Paused**, depending on the object. The milestone timer records the time when the checkbox was selected.

## Resume a Milestone Timer Manually

If the record hasn’t exited the entitlement process and the milestone timer was previously stopped manually, a support rep can resume the milestone timer by deselecting the **Is Stopped** or **Incident Paused** checkbox.

## Stop a Milestone Timer with an Entitlement Process

When a record exits an entitlement process and the milestone timer wasn’t already manually stopped, the milestone timer is stopped at the time that the record exits the process. If a record exits the entitlement process, but a user clicks **Is Stopped** or **Incident Paused** afterwards, the milestone timer stops at the time that the entitlement exits and not when the checkbox is selected.

## Resume a Milestone Timer with an Entitlement Process

If the record reenters the entitlement process and the milestone timer wasn’t previously stopped manually, the timer resumes from the time that the record exited the entitlement process.

## Milestone Timers Ignore Stops After the Milestone Target Date Is Violated

When a record violates the milestone timer’s target date, the milestone timer calculates the amount of time that the milestone is overdue. Milestone timers count the total amount of time after the milestone is violated, regardless of whether the timer was stopped after the violation. If a user selects **Is Stopped** or **Incident Paused** after the milestone is in violation, the timer appears to be paused at the time that it was stopped, but if the checkbox is deselected, the timer also includes the period where it was paused. For example, a milestone timer is stopped 20 seconds after it’s in violation. After 20 more seconds, the support rep resumes the timer, which now reflects a 40-second violation.

## Milestone Timers Inside and Outside Of Business Hours

Milestones operate according to the business hours defined in entitlement management, which means the milestone date and time is calculated based on business hours. The milestone timer pauses outside of business hours. If a milestone starts at 4:30 PM with a 60-minute time trigger, and business hours are from 9:00 AM to 5:00 PM every day, only 30 minutes are counted on the same day (until 5:00 PM). The remaining 30 minutes timer resumes when business hours start again at 9:00 AM the next day, making the final target date and time 9:30 AM the next day.

If a milestone is stopped and restarted inside of business hours, the timer resumes where it left off. For example, if the timer stopped with 10 hours and 5 minutes left and was paused for 5 minutes, when it resumes it has 10 hours and 5 minutes left. The target date is updated, as the paused duration is added to the original target date.

If a milestone is stopped and restarted outside of business hours, the amount of time that passes while it’s paused gets deducted from the timer. For example, if the timer stopped with 10 hours and 15 minutes left and was paused for 5 minutes, when it resumes it has 10 hours and 10 minutes left.