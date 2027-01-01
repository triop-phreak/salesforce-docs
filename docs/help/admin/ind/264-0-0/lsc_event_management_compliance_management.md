---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 382251389417f12b69f733c3f8744dae46d0863d80facbd2b65d5a5a138ea3cf
title: Compliance Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_compliance_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_compliance_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecec10e315e29c851ff3561e04bc074fffb805727981368a8265f18e1c683155
description: Provide event organizers with quick access to organizational policies and regulatory requirements concerning an event. Configure compliance statements that provide regulatory guidance and require acknowledgment before the organizer can proceed with the event. Organizers can affirm their understanding and capture their acknowledgment from within the event workflow itself.
products:
  - Life Sciences
release: "264"
---
# Compliance Management

Provide event organizers with quick access to organizational policies and regulatory requirements concerning an event. Configure compliance statements that provide regulatory guidance and require acknowledgment before the organizer can proceed with the event. Organizers can affirm their understanding and capture their acknowledgment from within the event workflow itself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46838e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46838e68 ">To configure a Lightning App Builder component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46838e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## How Compliance Works

To embed the policy statements in the workflow, first configure the Life Sciences Events: Compliance Statements Lightning App Builder component onto the Managed Event’s record page. Define the number of statements for which the responses are automatically saved by the system. When a Managed Event record is created, the MngEventComplianceStatementsHandler trigger handler fetches the statements from the Compliance Statement Definition records, and populates the Managed Event object’s Compliance Statements field in JSON format. Only Compliance Statement Definition records of Compliance Note or Compliance Agreement statement type, of Managed Event module type and with the statement text filled in are eligible for the Compliance Statement component. After the organizer responds, the system updates the JSON with the responses and adjusts values in the Compliance Agreement Status field accordingly.

Compliance Statement Definition continues to have the status as Agreement Required, till all the mandatory compliance statements are accepted. After the statements are accepted, the status changes to Agreed.

Alternatively, choose to define disclaimers and terms and conditions in the compliance statements.

Only organizers and coorganizers of an event can respond to compliance statements.

## Compliance Sharing

For compliance statements to work as expected, create criteria-based sharing rules or share Compliance Statement Definition records with a public group or territory. For more information, see [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&type=5&language=en_US).

## Create a Compliance Statement Definition

To add event disclaimers, notes, acknowledgments, and related statements, create a Compliance Statement Definition record.

- For a compliance statement to be automatically added to a managed event, make sure you activate the MngEventComplianceStatementsHandler trigger handler.
- Set up participant roles, and add the organizer as an event participant.
- Add the Life Sciences Events: Compliance Statements Lightning App Builder component on the Managed Event’s record page.

1. From the App Launcher, find and select **Compliance Statement Definitions**.
2. Click **New**.
3. Select a statement type.
    - To add an informational statement, choose Compliance Note.
    - To add a statement that users must acknowledge, choose Compliance Agreement.
4. For Module Type, select **Managed Event**.
5. Enter the compliance statement.
    
    For example, I confirm that I have read and agree to comply with company policies regarding event management.
    
    This field is mandatory for statements to be displayed in the Life Sciences Events: Compliance Statements Lightning App Builder component.
6. For Usage Type, select **Life Sciences**.
7. For Statement Requirement Level, select whether the statement is optional or mandatory.
8. Select a display order.
9. Save your changes.

#### See Also

- [Create a Lightning Record Page for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5 "Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.")
- [Set Up an Event](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_set_up_event.htm&release=264.0.0&type=5 "Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.")