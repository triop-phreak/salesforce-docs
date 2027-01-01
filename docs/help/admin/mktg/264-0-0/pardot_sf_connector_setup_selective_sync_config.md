---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ba57327e55497b30790d5be71813daf752452fe6dcae053bfc06b6e0fae15b
title: Configure Marketing Data Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_selective_sync_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_selective_sync_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0688481d7d32d7351afa43356673c809828192af0ee27f22986303e311cdcbb5
description: Use Marketing Data Sharing rules to sync a subset of leads, contacts, opportunities, and custom objects.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure Marketing Data Sharing Rules

Use Marketing Data Sharing rules to sync a subset of leads, contacts, opportunities, and custom objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement</span> Lightning App in <span>Account Engagement <strong>Premium</strong> Edition</span> and <span>Account Engagement <strong>Advanced</strong> Edition</span> purchased or upgraded after February 12, 2019</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63424e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63424e69 ">To configure <span>Marketing Data Sharing</span>
              rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63424e69 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Before making changes, pause the Salesforce connector and ensure that all your business units are using the Salesforce connector v2.

Before creating Marketing Data Sharing rules, keep these considerations in mind.

- Each object can have only one rule. Each rule can be based on one Salesforce field and uses the equals operator.
- You can base a rule only on Salesforce fields that aren’t mapped to an Account Engagement field. The field must belong to the rule’s object, and the connector user must have read and edit access to it. If needed, change the field-level security to give the connector user access to the field.
- Marketing Data Sharing rules must be unique for each Account Engagement business unit. If a rule isn’t unique, sync issues can occur that skew your data.
- The Default setting for an object uses the connector user’s permissions to control which records sync. When you create a rule for an object, both the rule and the connector user’s permissions control which records sync.
- Marketing Data Sharing rules are case-sensitive. Make sure that you match the capitalization for the corresponding field values in Salesforce.

1. In the Lightning app, select **Account Engagement Settings** and then select **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector and then elect **Edit Settings**. Select **Marketing Data Sharing**.
2. Open a rule for editing.
3. Configure the rule.
4. Save the rule.
    
    When an object has a rule, the details appear in the Criteria column on the Marketing Data Sharing tab.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example If you want to sync only the leads in Europe, create a rule on the lead object based on the “region” custom field: `region__c= Europe`.

If you use Marketing Data Sharing rules for leads or contacts, criteria must be created for both leads and contacts. If you have multiple business units, you must add criteria for both leads and contacts in each business unit.

#### See Also

- [Configure the Connector User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5 "The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.")