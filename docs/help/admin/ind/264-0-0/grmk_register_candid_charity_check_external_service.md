---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9fa3141ffdbb71de55f95fa7a384f12ad3fcd2ac17dbbe39d264b7030ff439b
title: Register the Candid Charity Check External Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_register_candid_charity_check_external_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_register_candid_charity_check_external_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c3d7822fb20504cb4c562fb0fd4d65f3fff99efa581bb74425b283b9fe9dc11
description: Register an external service by using the Candid OpenAPI specification. Salesforce generates the Apex classes and Flow actions that you use to call the API.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Register the Candid Charity Check External Service

Register an external service by using the Candid OpenAPI specification. Salesforce generates the Apex classes and Flow actions that you use to call the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7754e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7754e67 ">To register an external service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7754e67 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, [create a named credential for Candid Charity Check](https://help.salesforce.com/s/articleView?id=ind.grmk_create_named_credential_candid_charity_check.htm&release=264.0.0&type=5 "Create a named credential that specifies the Candid API base URL and links to the external credential that you created.").

1. From Setup, in the Quick Find box, find and select **External Services**.
2. Click **Add an External Service**.
3. Select **From API Specification**, and then click **Next**.
4. Set these fields.
    1. External Service Name: CandidCharityCheck
    2. Description: Enter See https://developer.candid.org/reference/charitycheck\_v1
    3. Service Schema: **Complete Schema**
    4. Named Credential: **Candid\_CharityCheck**
    5. In the Schema section, paste the [Candid Charity Check OpenAPI specification](https://developer.candid.org/openapi/652edf5da8f11e00683ee1a4).
5. Click **Save & Next**.
6. From Select Operations, select **charitycheck\_v1**.
7. Click **Next**.
8. Review the actions that Salesforce generates from the schema, and then click **Finish**.

Salesforce creates dynamic Apex classes for the external service.

CandidCharityCheck\_charitycheckx5fv1\_OUT\_200

This class represents a successful API response. Its data field references the other Apex class.

CandidCharityCheck\_charitycheckx5fv1\_OUT\_200\_data

This class contains all the fields the Charity Check API returns, including the descriptions from the OpenAPI specification.

To review these Apex classes, in Setup, go to Apex Classes, and then select **Dynamic Apex Classes**.