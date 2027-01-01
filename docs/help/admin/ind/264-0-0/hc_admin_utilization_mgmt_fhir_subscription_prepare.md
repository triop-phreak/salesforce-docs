---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19247bd69106bc477bb6748555e5ef53d2a10236f76e119d73df972e03fd1f03
title: Prepare to Use FHIR Subscription for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_fhir_subscription_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_fhir_subscription_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3db79c883a2d893971fa9d5830c08f4b2e9495f416434b7d9f2353dd98ede301
description: To use FHIR Subscription for Utilization Management, assign the required permisison sets and enable the feature in Setup.
products:
  - Health
release: "264"
---
# Prepare to Use FHIR Subscription for Utilization Management

To use FHIR Subscription for Utilization Management, assign the required permisison sets and enable the feature in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26693e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26693e66 ">To configure and enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26693e66 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users and then select **Users**.
2. Select the user you want to assign the permission sets to.
3. Click **Permission Set Assignments**, then **Edit Assignments**.
4. Move the Health Cloud Foundation and the FHIR Subscription permission sets to the Enabled Permission Sets list.
5. Save your work.
6. In the Quick Find box, enter FHIR Subscription and then select **FHIR Subscription Settings**.
7. Turn on the FHIR Subscription setting.