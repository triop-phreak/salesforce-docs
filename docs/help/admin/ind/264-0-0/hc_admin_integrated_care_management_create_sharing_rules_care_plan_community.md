---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3b7ab73a7ad20ebe773f597e9f3296a81e18169f93263ead460bfa5496890e
title: Create Sharing Rules for Users to Access Omnistudio Components and Records on Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_sharing_rules_care_plan_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_sharing_rules_care_plan_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a1aa9b310f6a30d8f40a2e377671236bae2c3b222695210189542cd4497d2e
description: Provide authenticated site users with access to Omnistudio components and care plan-related records. Create criteria-based sharing rules for the Omni Data Transformation, Omni Process, Omni UI Card objects, and for other objects relevant to care plans.
products:
  - Health
release: "264"
---
# Create Sharing Rules for Users to Access Omnistudio Components and Records on Your Site

Provide authenticated site users with access to Omnistudio components and care plan-related records. Create criteria-based sharing rules for the Omni Data Transformation, Omni Process, Omni UI Card objects, and for other objects relevant to care plans.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177326e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177326e65 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177326e65 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. In the Sharing Rules related list for Omni Data Transformation, click **New**.
3. Enter the label name and rule name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The label name appears on the user interface. The rule name is a unique name used by the API and managed packages.
    
    ![Sharing Rules for Omni Data Transformation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/sharing_settings_omnidata_transformation.png)
4. If necessary, enter a description of the sharing rule.
5. For the rule type, select **Based on criteria**.
6. Under Select which records to be shared, select **Active** for Field, **equals** for Operator, and enter True for Value.
7. Under Select the users to share with, select **Public Groups** and **All Customer Portal Users**.
8. Save your changes.
9. Similarly, create sharing rules for the Omni Process, Omni UI Card, and other relevant objects such as Account, Case, Care Plan Template, Problem Definition, Goal Definition, Action Plan, Action Plan Template, Assessment, and External Assessment Definition.

#### See Also

- [_Salesforce Help:_Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&type=5&language=en_US)