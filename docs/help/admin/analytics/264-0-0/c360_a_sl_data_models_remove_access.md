---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6508c757fefa16d746644888bd660b6e6b36489ab36d47064e7094e0bc5dcc85
title: Remove Access to Semantic Model in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_remove_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_remove_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba066dfc1842f07218e58000b16822e40f0c72f9c3d6b64c01f4646a8f14c76e
description: Remove access to a semantic model so that users can no longer view or edit that model in Tableau Semantics. You can remove access for individual users, and you can restrict the general access for the model so that only users who are individually added can access it.
products:
  - Data 360
release: "264"
---
# Remove Access to Semantic Model in Tableau Semantics

Remove access to a semantic model so that users can no longer view or edit that model in Tableau Semantics. You can remove access for individual users, and you can restrict the general access for the model so that only users who are individually added can access it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16671e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e63 ">To remove access to a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remove access for individual users

1. In Data Cloud, go to the Semantic Layer tab and select **Share** from the drop-down list of options for the semantic model. Alternatively, open the model and click **Share** in the top right corner.
    
    The Share Semantic Model window opens.
2. Next to a user’s name, select **Remove Access**, then click **Remove Access** to confirm.
3. Click **Done**.

## Restrict general access for all users

1. In Data Cloud, go to the Semantic Layer tab and select **Share** from the drop-down list of options for the semantic model. Alternatively, open the model and click **Share** in the top right corner.
    
    The Share Semantic Model window opens.
2. Under General Access, select **Restricted**
3. Click **Done**.

Only the users listed under Users with Access can view or edit the semantic models with restricted general access.