---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75c51bab6c79e989f052e394d19ad75ca86c8bcde7fc072417da40fe925cd80
title: Overview of the Update Member Details Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_overview_update_member_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_overview_update_member_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 717c27618016668a81890d8e889519c00b3a765b9650fecc3ae381fa4b1d6949
description: Learn about the Update Member Details process template and its components. Also, understand how you can use the template to create loyalty program processes based on your requirements and execute the processes.
products:
  - Loyalty Management
release: "264"
---
# Overview of the Update Member Details Process Template

Learn about the Update Member Details process template and its components. Also, understand how you can use the template to create loyalty program processes based on your requirements and execute the processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip If your loyalty program has Corporate type members, customize the process created using the Update Member Details process template to update the Account records related to corporate members.

## How Do You Clone the Template if You Want to Credit Points to Members for Updating their Membership Profile?

You can clone the Update Member Details process template to update member details and credit points to members for updating their membership details.

Before you clone the Update Member Details process template, ensure that you create and activate a loyalty program process that credits points to members for updating their membership details. The process type of the loyalty program process must be TransactionJournal. Select a journal type and subtype that’s unique to the process, if you want to credit points to your member for updating member details. If you don’t want to credit any points, then leave the journal type and journal subtype fields blank.

When you clone the Update Member Details process template, select the same journal type and subtype as the loyalty program process that credits points to members for updating their membership details. The Update Member Details rule in the cloned process contains three steps. The third step in named Credit Points. The Credit Points step is a Run Program Process type action that runs the loyalty program process that you’ve created to credit points to members for the updating their membership details.

- The Journal Type can be any one of these values – Accrual, Redemption, Accrual Reversal, Redemption Reversal, Points Expiration, Qualifying Points Reset, and Manual Points Adjustment
- The Journal Subtype values include: CreditPointsSubtype, DebitPointsSubtype, Member Details Update, Member Enrollment, Member Referral and so on. You can filter and track the points by journal subtype so that are aware of points credited to members for a specific activity. For example, you can track the number points credited for member referrals.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Cloud Kicks has created a loyalty program process to credit 50 points to members whenever members update their membership profile. The process is named Credit Points for Membership Update. The journal type of the process is Accrual and the journal subtype is Member Details Update. Cloud Kicks wants to run one process to update membership details and credit points to members for updating their membership details.

Cloud Kicks clones the Update Member Details process template and selects Accrual as the journal type and Member Details Update as the journal subtype of the cloned process. The rule in the cloned process has three steps:

- Update Member Record
- Update Member’s Contact Record
- Credit Points

The Credit Points step runs the Credit Points for Membership Update loyalty program process.

## What Does the Template Contain?

The template contains a rule and set of parameters. The Update Member Details rule contains two steps, one to update the member’s Loyalty Program Member record and another to update the member’s Contact record. The parameters store values that the rule uses to update member details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e126">Rule Step Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e129">What Does the Rule Step Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e132">Parameters used in the Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e135">What Does the Parameter Do?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e138">Examples of Customization</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Step Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d39848e126 ">Update Member Record</td>

            <td data-label="What Does the Rule Step Do?" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d39848e129 ">Updates the Loyalty Program Member record of the member with the details
              provided in the input parameters.</td>

            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">MembershipNumber</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed membership number of the member.</td>

            <td data-label="Examples of Customization" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d39848e138 ">
              <ul>
                <li>If you store members’ shopping preference in a custom field on the Loyalty Program
                  Member record, you can add that field to the step and create a parameter to store the
                  field value. </li>

                <li>If you don’t provide members the capability to change their membership number, you can
                  remove the MembershipNumber input parameter.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">EnrollmentDate</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed enrollment date of the member.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">EnrollmentChannel</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed enrollment channel of the member.</td>

          </tr>
          <tr class="">
            <td data-label="Rule Step Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d39848e126 ">Update Member’s Contact Record</td>

            <td data-label="What Does the Rule Step Do?" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d39848e129 ">Updates the member’s related Contact record with the details provided in
              the input parameters.</td>

            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">Email</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed email ID of the member.</td>

            <td data-label="Examples of Customization" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d39848e138 ">
              <ul>
                <li>If you store the member’s alternate delivery addresses in a custom field, you can add
                  that field to the step and create a parameter to store the field value.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">MobilePhone</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed mobile phone of the member.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">LastName</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed last name of the member.</td>

          </tr>
          <tr class="">
            <td data-label="Parameters used in the Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e132 ">FirstName</td>

            <td data-label="What Does the Parameter Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e135 ">This input parameter stores the changed first name of the member.</td>

          </tr>
        </tbody>
      </table>

## How Can You Execute the Processes Created Using the Update Member Details Process Template?

Loyalty Management provides a Business API to execute processes created by cloning loyalty program process templates. The [UpdateMemberDetails API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_update_member_details.htm) can be integrated with an external system to ensure that it’s executed when a member changes their details on the external system. If members update their details on your ecommerce site, integrate the site with the API to ensure:

- The API is executed when members’ change their details
- The members’ changes are provided in the API request.

In the API, you must specify these values to execute the API for your cloned process:

- In the API endpoint, specify the API name of your cloned process.
- In the API request, specify the values for the parameters that are used in the Update Member Details rule.
    
    You must specify the ID of the Loyalty Program Member record that must be updated, the ID allows the process to identify which member’s details must be updated.

When you execute the API, it runs the loyalty program process and the process updates the Loyalty Program Member and Contact records using the values provided in the API request. If the process contains the Credit Points step, the process selected in the step is automatically run to credit points to the member.

## Examples of How You Can Use the Template

You can clone and extend the template based on your requirements. Here are a few ways you can use the template:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e307">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39848e310">How to Achieve the Use Case?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e307 ">Members update all of their membership details on a single page on your ecommerce
              site</td>

            <td data-label="How to Achieve the Use Case?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e310 ">
              <ul>
                <li>Clone the template.</li>

                <li>In the Update Member Details rule:<ul>
                    <li>Edit the Update Member Record step to include standard or custom Loyalty Program
                      Member fields that members can update on your site.</li>
                    <li>Edit the Update Member Record step to include standard or custom Contact fields that
                      members can update on your site.</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e307 ">Members update their membership details on the loyalty program’s app and update their
              shopping preferences on your ecommerce site.</td>

            <td data-label="How to Achieve the Use Case?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39848e310 ">
              <p>You can create two processes using the template. The process is used to update member
                details that member’s update on your loyalty program site and another process to update
                member details that members changes on your shopping site.</p>
              <ul>
                <li>To update member details changed on the loyalty program’s site:<ul>
                    <li>Clone the template.</li>
                    <li>In the Update Member Details rule:<ul>
                        <li>Edit the Update Member Record step to include standard or custom Loyalty Program
                          Member fields that members can update on your loyalty program site.</li>
                        <li>Edit the Update Member Record step to include standard or custom Contact fields
                          that members can update on your loyalty program site.</li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li>To update member details changed on ecommerce site:<ul>
                    <li>Clone the template for a second time.</li>
                    <li>In the Update Member Details rule:<ul>
                        <li>Edit the Update Member Record step to include standard or custom Loyalty Program
                          Member fields that members can update on your ecommerce site.</li>
                        <li>Edit the Update Member Record step to include standard or custom Contact fields
                          that members can update on your ecommerce site.</li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>