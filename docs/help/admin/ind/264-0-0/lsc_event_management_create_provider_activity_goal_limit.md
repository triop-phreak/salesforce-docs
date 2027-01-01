---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916154efe1618c5e5e8af58df9df61b570fa56e6d25e6cbb7bc64ca8eb4948cb
title: Create a Provider Activity Goal Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_create_provider_activity_goal_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_create_provider_activity_goal_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8cca161448d4d062572266ec47b8b3bce26ea19c53c406f8aa74605cf2782f5
description: Create the provider activity goal limit, associated with the goal measure. Set the monetary limit that is used by the account across all the events an account is associated with.
products:
  - Life Sciences
release: "264"
---
# Create a Provider Activity Goal Limit

Create the provider activity goal limit, associated with the goal measure. Set the monetary limit that is used by the account across all the events an account is associated with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226411e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226411e38 ">To configure provider activity goal limits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226411e38 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The system allows users to record actual expenses that surpass the monetary limit set in the provider activity goal with a Managed Event Participant Discrepancy record created as a warning.

If the provider activity measure type’s Alert Type field is set to Error, the system blocks the participant from being added to another event if their monetary limit is already at cap or has been exceeded.

If the provider activity measure type’s Alert Type field is set to Warn, the system allows the participant to be added to another event even if their monetary limit is already at cap or has been exceeded.

1. From the App Launcher, find and select **Provider Activity Goal Limits**.
2. Click **New**.
3. For Provider Activity Measure Type, select the monetary cap measure type.
    
    Choose the provider activity measure type you created for the block or the warn scenario.
4. Select the provider activity goal.
5. Enter an amount as the monetary limit. This amount is used by the account across all events.
6. Save your changes.