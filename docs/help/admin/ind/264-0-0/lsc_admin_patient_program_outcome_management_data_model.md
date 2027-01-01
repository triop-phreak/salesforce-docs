---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8b38b4c34e2912b2ed882a8dd199868a862f1f80d17b8fe0c5b81408106972f
title: Patient Program Outcome Management Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f973501271545da1980598295a1523b4b3fc3b4d6c9af752efb0cf5d45360fd8
description: Patient Program Outcome Management uses a variety of objects to capture program outcomes and measures. A program lead defines the program outcome and indicators, and links patient progress with program outcomes. A case manager works with patients and captures patient reported outcomes.
products:
  - Life Sciences
release: "264"
---
# Patient Program Outcome Management Data Model and Permissions

Patient Program Outcome Management uses a variety of objects to capture program outcomes and measures. A program lead defines the program outcome and indicators, and links patient progress with program outcomes. A case manager works with patients and captures patient reported outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Here’s the set of objects used in Patient Program Outcome Management and the level of access that case managers need for the objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d198695e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d198695e77">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d198695e80">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Account </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Business Accounts represent organizations involved with your
              business,
              and Person Accounts represent patients.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Care Program</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents a set of activities, such as a patient therapy, financial assistance,
              education, wellness, or fitness plan, offered to participants by an employer or
              insurer.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Care Program Enrollee</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents a participant enrolled in a care program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Indicator Assignment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents the assignment of an indicator definition that's used to measure the
              performance of an outcome or a related activity.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Indicator Definition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents information about the indicator assignment and the process of measuring and
              calculating the indicator results.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Indicator Performance Period</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents information about a specified time period including the frequency of
              calculating indicator results and the baseline value of the indicator.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Indicator Result</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents the result of an indicator assignment for the specified time period that
              can be used to track the performance of the indicator.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Outcome</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents information about the expected change in participants that is driven by the
              organization's activity.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Outcome Activity</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents a junction between the outcome and the object that's related to the
              activity undertaken by an organization to achieve that outcome.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Party Indicator Result</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents information about a party for which the indicator result is
              calculated.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Time Period</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents the time period that's used to calculate the indicator performance and
              result.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e74 ">Unit Of Measure</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e77 ">Represents the units of measure for care metrics and care observations.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d198695e80 ">Read</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.250.0.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm)