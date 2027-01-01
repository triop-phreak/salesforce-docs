---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92550324fa63388341acb2bd357468ca0c7ee12a1051656f709d96ee05ceeb84
title: Considerations for Using Utilization Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_considerations_utilization_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_utilization_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ca178bacd550bb6ee3c2f23ace8b1535dfe92f468f2d1ea895602e6eba3aac6
description: Before you get started with utilization limits, find out more about the criteria configuration structure and additional considerations.
products:
  - Life Sciences
release: "264"
---
# Considerations for Using Utilization Limits

Before you get started with utilization limits, find out more about the criteria configuration structure and additional considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

An account can be associated with several Provider Activity Measure Type records, each defining unique activity limits, JSON-based criteria configurations, and alert type settings.

## Criteria Configuration Structure

The Provider Activity Measure Type record must be configured in the structure specified in the sample code.

```json
{
  "version": 1,
  "contextCondition": {
    "conditions": [
      {
        "field": "EventMgmtPtcpTypeRoleMap.EventMgmtParticipantType.StandardType",
        "operator": "In",
        "value": "Attendee;Expert"
      }
    ]
  },
  "utilizationTypes": {
    "estimated": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "SignUpComplete"
        }
      ]
    },
    "committed": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "CheckInComplete"
        }
      ]
    },
    "actual": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "Attended"
        }
      ]
    }
  }
}
```

First, the JSON must pass through a context condition section, which determines which records should be counted toward the Account Utilization Limit. Only records that match these conditions will be tracked by the system.

```json
{
  "version": 1,
  "contextCondition": {
    "conditions": [
      {
        "field": "EventMgmtPtcpTypeRoleMap.EventMgmtParticipantType.StandardType",
        "operator": "In",
        "value": "Attendee;Expert"
      }
    ]
  }
```

The context condition can reference fields from the Managed Event Participant object and any related objects, as long as the relationship path doesn't exceed 5 levels.

In this example, the context condition filters records that are participants of type attendee or expert.

After passing through the context condition section, the records are categorized into one of the three utilization types—estimated, committed, and actual.

In this example, the attendee or expert is put into the buckets based on the attendance status.

If the record’s attendance status is SignUpComplete, it’s put into the estimated bucket.

If the record’s attendance status is CheckInComplete, it’s put into the committed bucket.

If the record’s attendance status is Attended, it’s put into the actual bucket.

Each participant is placed in one of the estimated, committed, or actual buckets. An update moves the ID between arrays in Additional Information field, but the ID is not duplicated.

If the record being processed matches multiple bucket criteria, it's put into one of the three buckets, in this priority order: Estimated, Committed, Actual.

```json
"utilizationTypes": {
    "estimated": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "SignUpComplete"
        }
      ]
    },
    "committed": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "CheckInComplete"
        }
      ]
    },
    "actual": {
      "conditions": [
        {
          "field": "AttendanceStatus",
          "operator": "In",
          "value": "Attended"
        }
      ]
    }
  }
}
```

After the attendee or expert is added to the event, the Provider Activity Goal Measure record associated with the account is updated to display the current utilization details. Based on the utilization type in the Provider Activity Goal Measure record, the Managed Event Participant ID is added to the estimated, actual, or committed bucket in the Provider Activity Goal Measure’s Additional Information field. Other fields like Total Actual Activity Value, Total Scheduled Activity Value are also updated accordingly.

Provider Activity Measure Type records are used for filtering both Managed Event Participant records and Managed Events records, and categorizing the respective record based on the utilization type. Follow the sample JSON code for more information.

## Write-In Participant Exception

Utilization Limit provides an exception for how write-in participants are handled by the system. When either the old value (before update) or new value (after update/insert) of the participant's StandardType is WriteIn, the account is always added to the event, even when the Provider Activity Measure Type’s AlertType is set to Error (block scenario). This applies to both new Write-In participants and Write-In reconciliation scenarios where a Write-In is being converted to another attendee type. A Managed Event Participant Discrepancy record is created with a discrepancy reason. This exception ensures Write-In participants and their reconciliation workflows are never blocked by utilization limits, while still maintaining an audit trail of the limit breach.

## Mobile Sync

When sales reps update or delete a Managed Event record or Managed Event Participant record in offline mode, even if the Provider Activity Measure Type’s Alert Type is set to Error, the mobile always allows the action. The utilization limits are recalculated only after syncing with the web, and a Managed Event Participant Discrepancy record is created to record the exception.

If the Managed Event record or Managed Event Participant record is updated on the web and on the online mobile in parallel, but the web and the mobile aren’t synced yet, the system allows the action. On syncing with the web, the system recalculates the utilization limits, and creates a Managed Event Participant Discrepancy record to log the exception.

## Batch Jobs

The Share Provider Activity Goals Based on Activity Plan Type batch job shares the provider activity goals that are associated with activity plans of type Event Management Limit with the territories aligned with an account. For goals that are associated with other types of activity plans, the job shares the goals in accordance with the sharing setting of the activity plan.

## Next Steps

Make sure you configure the following components in Lightning App Builder. For more information, see [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US).

- Drag the Record Update Validation Notifier component onto the Managed Event and Managed Event Participant record pages. This component subscribes to the event and displays alerts and notifications when the account reaches the utilization limit. The toast message that’s displayed is generated by the Salesforce platform. This is a mandatory step, without which users won’t get the relevant notification on the Managed Event and the Managed Event Participant record pages.
- Drag the Account Utilization Tracker on to the Account record page and the Expert record page. This tracker shows the activity plan, the time period, the utilization limit (goal limit), utilized count, and the available count of an account.