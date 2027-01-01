---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21205180a3bbd01ffaa894ac306c3f93e45d91e05fd730e86b74764c1ccd6cce
title: Set Up Sharing Rules for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 217ab9e0654ad88fbb73d480ad8992abad85fc48fd4fc6d0d80d252e9ff1eb9a
description: Use sharing rules to extend sharing access to your portal users. Sharing rules give portal users greater access by making automatic exceptions to your org-wide sharing settings. Add sharing rules to give your portal users access to relevant records that they need when submitting service process requests.
products:
  - Financial Services
release: "264"
---
# Set Up Sharing Rules for Service Processes

Use sharing rules to extend sharing access to your portal users. Sharing rules give portal users greater access by making automatic exceptions to your org-wide sharing settings. Add sharing rules to give your portal users access to relevant records that they need when submitting service process requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d329093e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d329093e69 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d329093e69 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. To let your portal users access the OmniScripts of all the service processes, set up sharing rules for the Omni Process object.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Sharing Rules, next to Omni Process Sharing Rules, click **New**.
    3. Enter the label name and rule name.
    4. For the rule type, select **Based on Criteria** to specify the field, operator, and value criteria that records must match to be included in the sharing rule.
    5. For Field, select **Type**, for Operator, select **Equals**, and for Value, enter FSC.
    6. For Share with, select **Public Groups** from the first dropdown list and **All Customer Portal Users** from the second dropdown list.
    7. For Access Level, select **Read Only**.
    8. Save your changes.
2. To show a list of valid document types that portal users can select when submitting a service process request, set up sharing rules for the Decision Matrix object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Setting up a sharing rule for the Decision matrix object is required only for the Address Update service process.
    
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Sharing Rules, next to Decision Matrix Sharing Rules, click **New**.
    3. Enter the label name and rule name.
    4. For the rule type, select **Based on Criteria** to specify the field, operator, and value criteria that records must match to be included in the sharing rule.
    5. For Field, select **Unique Name**, for Operator, select **Equals**, and for Value, enter GetAllRequiredDocumentTypes.
    6. For Share with, select **Public Groups** from the first dropdown list and **All Customer Portal Users** from the second dropdown list.
    7. For Access Level, select **Read Only**.
    8. Save your changes.
3. To let your portal users read the values in the decision matrix and populate the document type values, set up sharing rules for the Expression Set object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Setting up a sharing rule for the Expression Set object is required only for the Address Update service process.
    
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Sharing Rules, next to Expression Set Sharing Rules, click **New**.
    3. Enter the label name and rule name.
    4. For the rule type, select **Based on Criteria** to specify the field, operator, and value criteria that records must match to be included in the sharing rule.
    5. For Field, select **Unique Name**, for Operator, select **Equals**, and for Value, enter GetAllDocumentTypes.
    6. For Share with, select **Public Groups** from the first dropdown list and **All Customer Portal Users** from the second dropdown list.
    7. For Access Level, select **Read Only**.
    8. Save your changes.