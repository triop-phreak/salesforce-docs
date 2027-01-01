---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4965a131854d13ee966c4aa5252f3b8a8b8d87fd1225ffb1481e2edba430d84
title: Set Up Product Configuration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_set_up_product_configuration_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_set_up_product_configuration_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5441c6669f42b79d68fbf4b043c480efe8874dff03515800a789d8764a589989
description: Before you configure products on a group quote, set up a product configuration flow for the Group Summary product classification. The flow automatically loads group census group class records into the configurator and so that users don’t have to add group classes and members manually.
products:
  - Insurance
release: "264"
---
# Set Up Product Configuration Flow

Before you configure products on a group quote, set up a product configuration flow for the Group Summary product classification. The flow automatically loads group census group class records into the configurator and so that users don’t have to add group classes and members manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228634e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228634e70 ">To set up a product configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228634e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Census Quote Contract Management Partner Community</td>

          </tr>
        </tbody>
      </table>

A pre-built CnfgGrpSum flow is available out-of-the-box. This flow displays the list of group census group class summary records linked to the group census associated with the quote during configuration. When you select the group census group class summary records, the flow creates the corresponding quote line items for group summary and placeholder members.

1. From the App Launcher, find and select **Product Configuration Flows**.
2. Click **New**.
3. Specify these details:
    1. Enter CnfgGrpSum as the flow identifier.
    2. Set the status to active.
4. Save your changes.
5. Navigate to the Related tab.
6. In the Product Configuration Flow Assignments section, click **New**.
7. Select [**GroupSummary** as the product classification](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_product_classification.htm&release=264.0.0&type=5 "Set up product classifications to group attributes and provide reusable templates. For example, you can create a GroupSummary classification to model group-level attributes like Total Members and Average Age.").
8. Select **Dynamic Addition Flow** as the assignment type to trigger the flow automatically during configuration.
9. Save your changes.

When you configure quotes, this flow runs automatically to pull in group summary records.

#### See Also

- [Add and Configure Products on a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_and_configure_group_quote.htm&release=264.0.0&type=5 "Use the configurator to add a root product to a group quote and configure its group classes, members, and coverages.")