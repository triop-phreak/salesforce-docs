---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3512d99372f17bea5606bf6c57ae658952463fdb63ec68d37119f675fdf8a103
title: Track Chain of Custody Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_track_chain_of_custody_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_track_chain_of_custody_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d20f7ff9e9b59238458ab9a421639356ce7142e2623b1ed0718b1eadec3109dd
description: Capture all custody-related changes in a therapy orchestration workflow, including the date and time of past events, and new data that’s generated after every change. Ensure regulation compliance by tracking and auditing the history of chain of custody events.
products:
  - Life Sciences
release: "264"
---
# Track Chain of Custody Data

Capture all custody-related changes in a therapy orchestration workflow, including the date and time of past events, and new data that’s generated after every change. Ensure regulation compliance by tracking and auditing the history of chain of custody events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168613e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">To setup and manage Chain of Custody:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of Custody User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">To create custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">To set field history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168613e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Set field history tracking on Custody Item. See [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US).
2. Create a custom report type with Custody Item as the primary object. See [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US).

Alternatively, from App Launcher, find and select Custody Items, and view a list of custody item records.