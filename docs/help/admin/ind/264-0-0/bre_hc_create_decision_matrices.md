---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d7cf9cdee1b3521bca21f2509e2b9f8443f24c37547ab3e562fc0f47890ef6a
title: Create a Decision Matrix for Benefit Service Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_hc_create_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8364ecba7b71b883c046d992f96608219740447adb9839596ad9625787ededd8
description: Create a decision matrix to assign the prior authorization required status for the service codes defined in the Health Cloud objects and also for a few undefined ones.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Matrix for Benefit Service Codes

Create a decision matrix to assign the prior authorization required status for the service codes defined in the Health Cloud objects and also for a few undefined ones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26658e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26658e67 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26658e67 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26658e67 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26658e67 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/resources-global/_corporate/images/app_launcher_icon.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Matrix**, and then click **Next**.
5. Enter these details.
    - Name: Benefit Service Code
    - Type: Standard
6. Save your changes.

## Add Columns and Rows

1. On the Benefit Service Code decision matrix record page, click the **Related** tab.
2. On the Decision Matrix Versions related list, click the **Benefit Service Code V1** decision matrix version.
3. On the Matrix tab, click **Add Column**.
4. Enter these details.
    - Column Header: ServiceCode
    - Header Type: Input
    - Data Type: Text
5. Click **Add Column**.
6. Enter these details for the second column.
    
    - Column Header: PriorAuthorizationRequired
    - Header Type: Output
    - Data Type: Boolean
    
    ![Add Column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_sg_hc_add_column.png)
7. Click **Done**.
8. Click **Add Row**.
9. In the ServiceCode column, hover over the first row, and click ![Edit field pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_edit_icon.png).
10. Enter CPT23456 as the service code.
11. In the PriorAuthorizationRequired column, hover over the first row, and click ![Edit field pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_edit_icon.png).
12. To ensure prior authorization for the corresponding service code, select the checkbox.
13. Similarly, add the remaining service codes and their prior authorization required status.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d26658e335">ServiceCode</th>
                <th class="slds-cell-wrap" scope="col" id="d26658e338">PriorAuthorizationRequired</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="ServiceCode" headers="d26658e335">
                  <p>CPT23457</p>
                </td>
                <td class="slds-cell-wrap" data-label="PriorAuthorizationRequired" headers="d26658e338">Yes</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="ServiceCode" headers="d26658e335">
                  <p>CPT23458</p>
                </td>
                <td class="slds-cell-wrap" data-label="PriorAuthorizationRequired" headers="d26658e338">Yes</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="ServiceCode" headers="d26658e335">
                  <p>CPT23459</p>
                </td>
                <td class="slds-cell-wrap" data-label="PriorAuthorizationRequired" headers="d26658e338">No</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="ServiceCode" headers="d26658e335">
                  <p>CPT45678</p>
                </td>
                <td class="slds-cell-wrap" data-label="PriorAuthorizationRequired" headers="d26658e338">Yes</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="ServiceCode" headers="d26658e335">
                  <p>CPT67890</p>
                </td>
                <td class="slds-cell-wrap" data-label="PriorAuthorizationRequired" headers="d26658e338">No</td>
              </tr>
            </tbody></table>
14. Save your changes.
15. Click ![Dropdown Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dropdown_icon.png) on the top right, and select **Activate**.