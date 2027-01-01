---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75cbc9234c9d0ec622e4177a228ba343dde367f9397415d79762650a696f9dbc
title: Add an Activity Type to a Marketing App Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_external_activity_add_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_external_activity_add_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa8890cd65b8ff39b1845c248ce79eb2f3b96f6abae396bc5fdec61957c8e51d
description: To capture prospect activity that happens externally, add an activity type to your marketing app extension.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add an Activity Type to a Marketing App Extension

To capture prospect activity that happens externally, add an activity type to your marketing app extension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103304e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103304e65 ">To access Marketing Setup in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103304e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a marketing app extension record, and click **Related**.
2. Next to Activity Types, click **New**.
3. Enter a name for the activity type.
    
    ![New activity modal with example activity name "download video file".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_extensibility_new_activity.png)
4. Enter an API name for your activity, or you can use the name that’s generated when you enter the name of your activity type.
5. If needed, enter a description for internal use.
6. Leave Active in Automations deselected for now.
    
    After you complete the integration, return to this step to activate your activity.
7. Save your work.

Next, contact your developer to complete your integration.

#### See Also

- [External Activities: Next Steps](https://help.salesforce.com/s/articleView?id=mktg.pardot_external_activity_next_steps.htm&release=264.0.0&type=5 "After you set up a marketing app extension, assign it to a business unit, and add an activity type, it’s time to complete the integration. We recommend working with your developer to connect the activity types that you created to your third-party app or integration service.")