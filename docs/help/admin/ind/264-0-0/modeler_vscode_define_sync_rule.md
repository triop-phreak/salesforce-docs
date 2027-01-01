---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25770a8e2b6e557aaed782feb19431c4e023dcd47d7314c95285ce16d6093bc9
title: Define a Sync Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_define_sync_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_define_sync_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0d091237aaea6630eef50745accf53cb435d6ca0f8bd635168aed0d869fba9f
description: To distribute the Display object to the CG Cloud offline mobile app, sync the object to the mobile device by setting up a sync rule in the Sync Management app.
products:
  - Consumer Goods
release: "264"
---
# Define a Sync Rule

To distribute the Display object to the CG Cloud offline mobile app, sync the object to the mobile device by setting up a sync rule in the Sync Management app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8046e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8046e62 ">To define a sync rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8046e62 ">CGCloud Sync Admin</td>

          </tr>
        </tbody>
      </table>

Define these Display object fields in the MobilityRelevant field set. Exclude the Type field at this stage.

- Display Name
- Description
- Competitor Display
- Sales Org

1. From the App Launcher, find and select **Sync Configuration**.
2. Click **Tracked Objects**.
3. Click **Add Tracked Object** and then select **Displays**.
4. Define a filter for the display records. In this use case, filter the records by sales org by using this WHERE condition. `cgcloud__Sales_Org__c = $User.cgcloud__Mobility_Sales_Org__c`.
    
    If you remove the condition and execute, the records linked to a sales org different than 0001 also show in the query results.
5. In Field Sets, select the **MobilityRelevant** field set.
6. Save your changes.
7. To test the condition, click **Execute**.

The query results show the fields from the MobilityRelevant field set. You can see that `Type__c` field data doesn’t show in the result because it isn’t defined in the MobilityRelevant field set.