---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4813bd8f5521f9a6fbe6366693b44530c2fd830e6670b2decbcb06a8770d0776
title: Create a Rule for Multiple Educational Characteristic Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_complex_educhar_reqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_complex_educhar_reqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6028e1ba04b16c32a461ec9593e6f43dddb4b8c150517183c4d13812c561f896
description: Use the guided setup to include multiple educational characteristic requirements in a rule. For example, define a requirement that accepts juniors and seniors, or one that accepts juniors or seniors only with an Honors status.
products:
  - Education
release: "264"
---
# Create a Rule for Multiple Educational Characteristic Requirements

Use the guided setup to include multiple educational characteristic requirements in a rule. For example, define a requirement that accepts juniors and seniors, or one that accepts juniors or seniors only with an Honors status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45833e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45833e71 ">To create a rule for multiple educational characteristic requirements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45833e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45833e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45833e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

## Create a Rule with AND or OR Logic

1. From the App Launcher, find and select **Educational Characteristic Requirements**.
2. Click **New from Educational Characteristic Requirements Wizard**.
3. Enter a name.
4. (Optional) Select **Visible to Student**.
5. Configure the requirement logic.
    1. For Requirement Logic, select **All selected items (AND)** or **Any selected items (OR)**.
    2. Click **Add**.
    3. For Requirement Type, select **Educational Characteristic** or **Educational Characteristic Requirement**.
    4. Select a record.
        
        Only active records are available.
    5. Add more characteristics or requirements as needed.
    6. Click **Create Requirement**.

[Assign the educational characteristic requirement to courses](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_educhar_reqs_to_courses.htm&release=264.0.0&type=5 "To confirm a student’s eligibility during registration, assign educational characteristic requirements to a learning or a course offering.").

## Create a Rule with Custom Logic

1. From the App Launcher, find and select **Educational Characteristic Requirements**.
2. Click **New from Educational Characteristic Requirements Wizard**.
3. Enter a name.
4. (Optional) Select **Visible to Student**.
5. Configure the requirement logic.
    1. For Requirement Logic, select **Custom**.
    2. Click **Add**.
    3. For Requirement Type, select **Educational Characteristic** or **Educational Characteristic Requirement**.
    4. Select a record.
        
        Only active records are available.
    5. Add more characteristics or requirements as needed.
    6. In Custom Requirement Logic, enter your custom logic. For example, (1 AND 2) OR 3.
    7. Click **Create Requirement**.

[Assign the educational characteristic requirement to courses](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_educhar_reqs_to_courses.htm&release=264.0.0&type=5 "To confirm a student’s eligibility during registration, assign educational characteristic requirements to a learning or a course offering.").