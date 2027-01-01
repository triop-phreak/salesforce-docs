---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1940bf504a7cd3f6f7b10cb648e29f3a9f70be35dd6a99cbc64800c4f73b26a
title: Assign Educational Characteristic Requirements to Courses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_educhar_reqs_to_courses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_educhar_reqs_to_courses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 881be9fc824573c9528e3e51469ce9c6d51ce9f7e3826e497c173e411873c28d
description: To confirm a student’s eligibility during registration, assign educational characteristic requirements to a learning or a course offering.
products:
  - Education
release: "264"
---
# Assign Educational Characteristic Requirements to Courses

To confirm a student’s eligibility during registration, assign educational characteristic requirements to a learning or a course offering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124573e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124573e71 ">To assign educational characteristic requirements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124573e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124573e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124573e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

Each educational characteristic record generates an educational characteristic requirement record. For example, when the registrar creates an Honors educational characteristic, Education Cloud creates an Honors educational characteristic requirement. The requirement is available for assignment to learnings or course offerings.

When you assign multiple educational characteristic requirements to a course, you create a relationship among these requirements. For example, if you define a requirement that accepts only senior students in Biology, you connect the Senior and Biology Major requirements with an AND relationship.

But if you have a requirement that accepts junior or senior students with the Honors status, you have multiple relationships. Use the guided setup to streamline the creation of complex rules that have multiple or grouped relationships. See [Create a Rule for Multiple Educational Characteristic Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_complex_educhar_reqs.htm&release=264.0.0&type=5 "Use the guided setup to include multiple educational characteristic requirements in a rule. For example, define a requirement that accepts juniors and seniors, or one that accepts juniors or seniors only with an Honors status.").

1. From the App Launcher, find and select **Educational Characteristic Requirement Assignments**.
2. Click **New**.
3. Select an educational characteristic requirement.
4. In Assignment Record, assign the requirement to a learning or course offering.
    
    A requirement assigned to a learning applies to learning courses and course offerings nested under it. A requirement assigned to a course offering doesn't apply to the parent learning course or learning.
5. Save your changes.
6. Repeat these steps for each educational characteristic requirement that you want to assign.