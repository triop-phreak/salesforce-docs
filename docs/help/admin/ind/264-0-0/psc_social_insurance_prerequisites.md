---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7664b2edc30e86df5317671a7429ec0915dbe6a91f1b7790605eb5b53d15dd9d
title: Social Insurance Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26d1c7822559312897f02e99ebf8161abd0be6874ac6513465e95ab79999b5ed
description: Before you set up social insurance in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Social Insurance Prerequisites

Before you set up social insurance in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92997e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92997e81 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92997e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Enable Care Plans

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92997e155">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92997e155 ">To enable care plans:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92997e155 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Care, and then select **Care Plan Settings**.
2. Turn on Create and manage care plans.

## Assign Permissions

Assign these permission sets to anyone who sets up and works with social insurance objects.

- Benefit Disbursement Access
- Care Plans Access
- Program and Benefit Management Access

Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").