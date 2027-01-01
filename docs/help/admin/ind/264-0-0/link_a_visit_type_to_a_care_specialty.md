---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d354df0bfebdc7ac7b7de8623d777b3cdf489187f766ef1721310a493f4c6e1
title: Link a Visit Type to a Care Specialty
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/link_a_visit_type_to_a_care_specialty.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.link_a_visit_type_to_a_care_specialty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65121545dfa8ee3d780128d09a0b6f308f4903f0d9df80f14eb9dae23fdaeb17
description: For provider scheduling, create a work type care specialty record to link a visit type to a care specialty. When a scheduler selects a visit type in the Intelligent Appointment Management console to schedule an appointment, the linked care specialty is auto-selected in the console.
products:
  - Health
release: "264"
---
# Link a Visit Type to a Care Specialty

For provider scheduling, create a work type care specialty record to link a visit type to a care specialty. When a scheduler selects a visit type in the Intelligent Appointment Management console to schedule an appointment, the linked care specialty is auto-selected in the console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107122e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107122e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107122e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Work Type Care Specialties**.
2. Click **New**.
3. Enter a name for the work type care specialty record.
4. Select the work type.
5. Select the appropriate care specialty.
6. Save your changes.