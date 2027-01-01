---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad2759867c5a9135b6fbce3cd8799ba4e9fdc07331d6daef2ea20422c6f32ae
title: Opportunity History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a9209018f7cec5ac2a9c0b6e9546ab602c5586dc8d66d73e6773404bf34f06f
description: "Two related lists show changes to the fields on an opportunity record: One tracks field history, and the other tracks changes to the opportunity stage."
products:
  - Sales Cloud
release: "264"
---
# Opportunity History

Two related lists show changes to the fields on an opportunity record: One tracks field history, and the other tracks changes to the opportunity stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: all editions for orgs created before Summer ’09</p>
            <p style="margin-bottom:0;">Available in:
              <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for orgs
              created in Summer ’09 and later
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d43301e83">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43301e83 ">To view opportunities:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43301e83 ">Read on opportunities</td>

        </tr>
      </tbody>
    </table>

## Opportunity Field History

- Anytime a user modifies tracked standard or custom opportunity fields, a new entry is added to the Opportunity Field History related list. All entries include details of the change and who made it. Your Salesforce admin selects which fields to track.

## Stage History

- Anytime a user changes the Amount, Probability, Stage, or Close Date fields on an opportunity, a new entry is added to the Stage History related list. All entries include details of the change and who made it. Your admin can’t select which fields to track.
- Unlike field history data for other objects, which is retained for a limited time, opportunity stage history data isn’t automatically deleted.

Changes to the Amount and Quantity fields are tracked even when the change is the result of a change to an opportunity’s products or schedules.

#### See Also

- [Manage Settings to Show Changed Deals](https://help.salesforce.com/s/articleView?id=sales.manage_opportunity_motion.htm&release=264.0.0&type=5 "Help your sales team prioritize work by highlighting recent changes in deal size and close date. For example, calling out recent changes to deals can help sales managers with their weekly coaching sessions. This feature is turned on by default, but you can turn it off (and back on).")
- [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US)