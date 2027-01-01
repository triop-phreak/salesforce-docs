---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baecf6ffa860876d58758988c171a77825c22719de3f7b0d86fc857019d66ed6
title: Reconfigure B2B Marketing Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_reconfigure_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_reconfigure_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2df75ac082246487f1b23108893098281f96d4a7564540fafba3db537d68cd65
description: If you make a mistake during setup or have new business needs, you can change the configuration of your B2B Marketing Analytics app at any time.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Reconfigure B2B Marketing Analytics

If you make a mistake during setup or have new business needs, you can change the configuration of your B2B Marketing Analytics app at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an extra cost in legacy Account Engagement <strong>Pro</strong> and <strong>Ultimate</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27447e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27447e86 ">To reconfigure B2B Marketing Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27447e86 ">Manage CRM Analytics Templated Apps AND Create B2B Marketing Analytics Apps OR B2B
              Marketing Analytics permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important This process overwrites custom dashboards. Before you reconfigure, [back up your app and save any dataset IDs](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_before_upgrade.htm&release=264.0.0&type=5 "Before you upgrade a B2B Marketing Analytics app, identify and log the dataset IDs that are referenced in your dataflows, lenses, and dashboards. The upgrade automatically replaces the IDs that are necessary for the standard dashboards in your app.").

1. Open your B2B Marketing Analytics app in Analytics Studio.
2. Click **Reconfigure app**.
    
    ![Header of a B2BMA app. Under the main heading is a subheading "Template used: B2B Marketing Analytics 1.0," infobubble, and the link text "Reconfigure app."](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_reconfigure_link.png)
    
    To migrate customizations, move dashboards, datasets, and saved lenses into My Shared App or My Private App. Next, upgrade the app and edit the existing queries to reference the new dataset IDs. Confirm that important assets and customizations are available in the new app.
3. Work through the setup questions.
4. Click **Done**.

Check the update status at **Settings** | **Data Manager** | **Dataflow View** in Analytics Studio.