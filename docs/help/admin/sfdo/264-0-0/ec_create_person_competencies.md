---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3217279aefb4c8921e99e8bc3d75c17a46fd5a253da05b28cc3d253d2fc034e
title: Assign Competencies to Students
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_person_competencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_person_competencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd9acbefef4c7e9f0e7bcdebe9e22277a0a5e5a88dfde74c3e157e483d2c83ae
description: Assign a competency to a student and record their proficiency, verification status, and the dates it applies, so advisors know each student's starting point and can tailor their guidance.
products:
  - Education
release: "264"
---
# Assign Competencies to Students

Assign a competency to a student and record their proficiency, verification status, and the dates it applies, so advisors know each student's starting point and can tailor their guidance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152519e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152519e76 ">To create person competencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152519e76 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

Advisors create person competencies to understand each student's starting point, enabling more personalized guidance and support. Students can self-enroll for these competencies through the portal. When a student enrolls for an involvement group through the portal, the competencies related to the involvement group are shown. Students can then add these as interested or acquired competencies. Students can also create their own person competencies through the portal.

Before you begin:

- [Set Up Your Org for Career Planning and Life Goals](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_org_for_career_planning_and_life_goals.htm&language=en_US)
- Define values for the Proficiency Level and Verification Status picklists in the Person Competency object using the Object Manager. By default, these picklists have no values.

1. From the App Launcher, find and select **Person Competencies**.
2. Click **New**.
3. Select the person's level of proficiency in the competency.
4. Select whether the person associated with the competency is an account or a contact and then select a corresponding value.
5. Select the status of the competency's verification for the person.
6. Select dates when the competency is effective and is no longer effective for the person.
7. Select the competency.
8. Select the stage of the person's competency.
9. Save your changes.