---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c0d9615fd377ba195d194e301b0adcf679e5f39015398f7841653fef257011
title: Create a Marketing Campaign Intelligence App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_mci_create_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_mci_create_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38ed17bf750e85a4e72607b0f6327e1b969ab7a886b52e225801a8875943a3c5
description: To explore sales and marketing dashboards and lenses, create an app with the Marketing Campaign Intelligence (MCI) app template. As feature updates become available to the app, you must upgrade it.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Marketing Campaign Intelligence App

To explore sales and marketing dashboards and lenses, create an app with the Marketing Campaign Intelligence (MCI) app template. As feature updates become available to the app, you must upgrade it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Premium</strong> Edition</span>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Plus</strong> and <strong>Advanced</strong> Editions</span> with the B2B Marketing Analytics Plus add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54490e93">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54490e93 ">To manage an MCI app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54490e93 ">B2B Marketing Analytics Plus Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54490e93 ">To view MCI apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54490e93 ">
              <p>B2B Marketing Analytics Plus User </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> CRM User, Sales User, or Service User
                permission set </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Analytics Studio**.
2. Select **Create**, and then select **App**.
3. Select **Marketing Campaign Intelligence**, and then click **Continue**.
4. After the checklist screen, enter a name for your app and click **Create**.
5. Check your email for a notification that the creation process is complete.
6. To refresh the data in your app, schedule a dataflow to run automatically.
    
    Dataflows are scheduled to sync every 24 hours by default. To make sure you have complete data, open **Edit Connection Mode** and schedule a periodic full sync.

During app creation, CRM Analytics also generates predictions in the Einstein Discovery story “Improve My Prospect Engagement.” To access it, open Analytics Studio and filter by Stories.

Keep an eye on the app header. When a new version of the Marketing Campaign Intelligence app becomes available, a link to upgrade appears. You can reconfigure your app at any time.