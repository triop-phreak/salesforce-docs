---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3280afc91df71116af706d869d4b4dd81bc4eab31b77016bfee37dd51bba3f3
title: Configure Group Class Contribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_group_class_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_class_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6117e92f6988342a8488d394a50de625be19d5cbbe4d60e7bec9f49be926dee1
description: Create one or more group class contribution records for each of the associated group classes with the account based on the plan or coverage information.
products:
  - Insurance
release: "264"
---
# Configure Group Class Contribution

Create one or more group class contribution records for each of the associated group classes with the account based on the plan or coverage information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d410584e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d410584e72 ">To configure group class contribution for bulk enrollment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d410584e72 ">Digital Insurance Group Enrollment and Digital Insurance Group Enrollment Partner
              Community</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d410584e72 ">To configure group class contribution for individual enrollment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d410584e72 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
        </tbody>
      </table>

This task is needed for group account with group classes or if the entire premium is not borne by the group members.

1. Create or use existing group class records for a given Account.
2. Create one or more group class contribution records for the group classes.
3. For each Group Class Contribution, define either a Contract Group Plan, Product, or Product Category.

- **[Learn About Group Classes and Group Class Contributions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_learn_about_group_classes_contributions.htm&release=264.0.0&type=5)**  
    Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors. Group class contributions have details about the benefits provided by the employer for a group class.
- **[Fetch Group Class Contribution Records for Premium Calculation](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_fetch_group_class_contribution_records.htm&release=264.0.0&type=5)**  
    During enrollment, fetch all the valid group class contribution records for the group class associated with each member.