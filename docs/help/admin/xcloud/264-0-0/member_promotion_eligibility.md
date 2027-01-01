---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23e6bf70f1e757b707e788584866e0c38d826fcb97816dd08b2ab93c998b572b
title: View Promotions Categorized by Member’s Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/member_promotion_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.member_promotion_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 408e9279501237355e4eb7b41cee23866a9d37b382204b176c5b26dac30da5b8
description: Loyalty program managers and customer service reps can use the Promotion Eligibility component on Loyalty Program Member records to view members’ eligibility for promotions. The component categorizes promotions that members are enrolled in, are eligible for but not enrolled in, and are ineligible for. The component also provides users access to list views that users can use to enroll members in eligible promotions.
products:
  - Loyalty Management
release: "264"
---
# View Promotions Categorized by Member’s Eligibility

Loyalty program managers and customer service reps can use the Promotion Eligibility component on Loyalty Program Member records to view members’ eligibility for promotions. The component categorizes promotions that members are enrolled in, are eligible for but not enrolled in, and are ineligible for. The component also provides users access to list views that users can use to enroll members in eligible promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69570e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e72 ">To view the Promotion Eligibility component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e72 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p>Read access on:</p>
              <ul>
                <li>Loyalty Program Member Promotion</li>

                <li>Loyalty Program Member Promotion Eligibility View</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The component can also categorize promotions based on whether the member belongs to the promotion’s Data Cloud segment. For the component to categorize promotions based on the promotion’s segment, admins enable the [Verify Member Data Cloud Segment for Transactions and Promotions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_cdp_setting.htm&type=5&language=en_US) in Setup. This setting ensures that promotions that aren't related to a member’s segment is categorized as an ineligible promotion for the member.

For promotions that are associated with Data Cloud segments, the component only lists promotions associated with segments whose activation’s last publish status is Success. The component ignores segments whose last publish status isn’t Success.

The Promotion Eligibility component doesn’t categorize promotions that don’t match these criteria:

- Status is active
- Promotions belong to the member’s loyalty program

The Promotion Eligibility component categorizes promotions based on specific criteria and logic:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69570e150">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69570e153">Category Criteria</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e150 ">Enrolled Promotions</td>

            <td data-label="Category Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e153 ">
              <ul>
                <li>Promotion doesn’t require enrollment</li>

                <li>Promotion requires enrollment and the member is enrolled</li>

                <li>One of these criteria is true:<ul>
                    <li>Promotion is related to a campaign and the member is part of the campaign</li>
                    <li>Promotion is related to a Data Cloud segment and the member is part of the
                      segment</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e150 ">Not Enrolled Promotions</td>

            <td data-label="Category Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e153 ">
              <ul>
                <li>Promotion requires enrollment and the member isn’t enrolled</li>

                <li>One of these criteria is true:<ul>
                    <li>Promotion is related to a campaign and the member is part of the campaign</li>
                    <li>Promotion is related to a Data Cloud segment and the member is part of the
                      segment</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e150 ">Ineligible Promotions</td>

            <td data-label="Category Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d69570e153 ">
              <p>One of these criteria is true:</p>
              <ul>
                <li>Promotion is related to a campaign but the member isn’t part of the campaign</li>
                <li>Promotion is related to a Data Cloud segment but the member isn’t part of the
                  segment</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If a promotion is related to a campaign with no campaign members, all loyalty program members are considered eligible for the promotion.

The component lists six promotions in each category. Users can search for a particular promotion to see which category the promotion belongs to. Users can also go from the component to the list views to see a complete list of promotions for each category. The component also categorizes all promotions as ineligible for Group-type members and members whose status isn't Active.

1. On the Loyalty Program Members related list on a Loyalty Program record, click the member that you want to view promotions for.
2. Review the Promotion Eligibility component on the record.
3. To enroll the member for an eligible promotion that the member isn’t enrolled in:
    1. Click **View All Promotions**.
    2. Select the **Not Enrolled Promotion** list view.
    3. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png) next to the promotion that you want to enroll the member in.
    4. Click **Enroll**.

- **[Show the Promotion Eligibility Component on Contact and Account Records](https://help.salesforce.com/s/articleView?id=xcloud.member_promotion_eligibility_contact_account.htm&release=264.0.0&type=5)**  
    The Promotion Eligibility component is embedded in the Loyalty Member Profile component that can be added on Contact and Account records. Admins can turn on the visibility of the Promotion Eligibility component within the Loyalty Member Profile component. By using the component, customer service reps can view a member’s promotion eligibility on Contact and Account records and avoid navigating to the member’s Loyalty Program Member record.