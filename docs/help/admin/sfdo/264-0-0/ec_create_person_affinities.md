---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46bd1f1d7175b87fcb2797cd7d8645d777b6f02c4432437ed85ecc36a4a8853d
title: Record Student Affinities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_person_affinities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_person_affinities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6348ed465f7aa5bccbeb999df7e559586eb91731ca9ea41b9406c0ca43f062c9
description: Record a student's interests in Education Cloud so that advisors can recommend activities that build on them.
products:
  - Education
release: "264"
---
# Record Student Affinities

Record a student's interests in Education Cloud so that advisors can recommend activities that build on them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145904e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145904e76 ">To create person affinities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145904e76 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Set Up Your Org for Career Planning and Life Goals](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_org_for_career_planning_and_life_goals.htm&language=en_US)
- Define values for the Category, Sub Category, and Source picklists in the Person Affinity object using the Object Manager. By default, these picklists have no values.

1. From the App Launcher, find and select **Person Affinities**.
2. Click **New**.
3. Enter a name and a description.
4. Select a contact associated with the person affinity.
5. Select the type of the person affinity.
6. Select the category and sub category of the person affinity.
7. Select the information source of the person affinity.
8. Select whether the person affinity is active or not.
9. Save your changes.