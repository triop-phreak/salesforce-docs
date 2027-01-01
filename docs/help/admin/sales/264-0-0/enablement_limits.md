---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b6410c51aa5febc55d20fd6700a78375009821b1757830fbfa44aadb87efdb7
title: Enablement Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fe3284aa2ddc3141c0ab122bf60ef6f5d94bd9da2b1f0885b02149861a97d91
description: When creating Enablement measures, creating Enablement programs, and making programs available to users, keep limits for measures, programs, and enrollment in mind.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Limits

When creating Enablement measures, creating Enablement programs, and making programs available to users, keep limits for measures, programs, and enrollment in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Program Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e117">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e120">Sales Programs in Lightning Experience</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e123">Partner Enablement Programs in Experience Cloud Sites</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of programs, including published and unpublished programs</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">300<a name="fnsrc_1" href="#fntarg_1"><sup>1</sup></a></td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">
              <p>The maximum number of items in a program, including:</p>
              <ul>
                <li>Outcome, if the Outcome-Based Program option is turned on</li>
                <li>Milestones</li>
                <li>Default and custom exercises</li>
              </ul>
            </td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">50</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">30</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of sections in a program</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">50</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">50</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of goals in a program, including outcome and milestones</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">10</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">5</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of composite goals in a program, including composite outcome and
              milestones</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">5</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">2</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum value for the Measure Target field in a milestone if the selected measure is
              of aggregation type Count</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">1,000</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">1,000</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum value for the Measure Target field in a milestone if the selected measure is
              of aggregation type Sum</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">999,999,999.99</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">999,999,999.99</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum value for the Day field in the outcome, a milestone, or an exercise</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">365</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">365</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of Feedback Request exercises in a program</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">6</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of reviewers for peer and manager feedback in a Feedback Request
              exercise</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">5</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of custom exercises in a program</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">50</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of custom exercise types in a Salesforce org</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">10</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of custom learning item types in an org</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">15,000</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e117 ">Maximum number of custom learning items of a specific type in an org</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e120 ">15,000</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e123 ">Not applicable</td>

          </tr>
        </tbody>
      </table>

## Measure Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e332">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e335">Sales Programs in Lightning Experience</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11309e338">Partner Enablement Programs in Experience Cloud Sites</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e332 ">Maximum number of measures</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e335 ">100</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e338 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e332 ">Maximum number of related objects in a measure</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e335 ">2</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e338 ">2</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e332 ">Maximum number of filter conditions referenced in a measure</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e335 ">
              <p>15 total:</p>
              <ul>
                <li>5 for the source object</li>
                <li>5 for each related object</li>
              </ul>
            </td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e338 ">
              <p>15 total:</p>
              <ul>
                <li>5 for the source object</li>
                <li>5 for each related object</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e332 ">Maximum number of levels on the measure filter condition lookup field</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e335 ">2</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e338 ">2</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e332 ">Maximum number of records that can be recorded on a milestone</td>

            <td data-label="Sales Programs in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e335 ">1,000</td>

            <td data-label="Partner Enablement Programs in Experience Cloud Sites" class="slds-cell-wrap" style="vertical-align:top;" headers="d11309e338 ">1,000</td>

          </tr>
        </tbody>
      </table>

## Enrollment Limits

  
| Limit | Sales Programs in Lightning Experience | Partner Enablement Programs in Experience Cloud Sites |
| --- | --- | --- |
| Maximum number of users assigned to or enrolled in a program | 1,000[2](#fntarg_2) | 10,000 |
| Maximum number of users that you can select individually in the assignment window | 1,000 | 1,000 |

To request an increase in the maximum number of users assigned to or enrolled in a program, submit a Salesforce Customer Support case.

#### See Also

- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Considerations and Limitations for Enrolling Users in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_assignments_guidelines.htm&release=264.0.0&type=5 "When you assign users to an Enablement program, certain factors can determine how assignments behave, such as permissions, assignment and selection limits, filters, and the user’s time zone. These factors can also affect users who self-enroll in programs.")
- [Enablement Lite Considerations and Limitations](https://help.salesforce.com/s/articleView?id=sales.enablement_lite_limits.htm&release=264.0.0&type=5 "Enablement Lite applies limits on programs and users and doesn’t include some related features like you get with full Enablement. Upgrading from Enablement Lite to full Enablement affects the permissions you assign and the analytics that your team is using to track program progress. After your full Enablement license expires, you won't be able to switch back to Enablement Lite.")
- [Considerations for Partner Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_considerations.htm&release=264.0.0&type=5 "In general, Partner Enablement programs in supported Experience Cloud sites behave similarly to sales programs in Lightning Experience. Some details for creating and launching Partner Enablement programs are different, and other considerations apply when you’re getting started with a supported Experience Cloud site.")

[1](#fnsrc_1) If you’re trying Enablement Lite, you can create up to 300 unpublished programs but publish only 2.

[2](#fnsrc_2) If you’re trying Enablement Lite, you can assign permissions to up to 15 users.