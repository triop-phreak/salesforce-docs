---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f5aee4efc1d3d7ebaf15aa9dc0b63673e57fe096d278d89b79899e16c2e00e9
title: Add a Consent Management Tab to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_add_tab_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_tab_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e27833ccd8e580831681575b3232b15e289122b90eb7f8383f92ac1c4755a5a
description: Create a central location to view a healthcare professional’s consent status, subscriptions, and communication preferences.
products:
  - Life Sciences
release: "264"
---
# Add a Consent Management Tab to a Record Page

Create a central location to view a healthcare professional’s consent status, subscriptions, and communication preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122579e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122579e66 ">To set up Consent Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122579e66 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122579e66 ">To create Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122579e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

Before you begin, make sure that related lists on the Account and Person page layout have CommSubscriptionConsent. You can add that from the Object Manager.

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click **Accounts**.
3. On the Accounts list view page, select a record to add the tab.
4. From Setup, select **Edit Page**.
5. Click the **Tabs** pane on the canvas, and in the properties section, click **Add Tab**.
6. Select the tab component, and then select a standard label or click **Custom** to enter a name.
7. In the Components pane, drag **Consent** to the new tab.
8. In the Components pane, drag the Related List - Single component to the new tab.
9. If you can’t find a Related List component, from Setup, open the Object Manager, and add it to the Account and Person Account page layouts.
    
    See [Add the Files Related List to Page Layouts](https://help.salesforce.com/s/articleView?id=experience.admin_files_related_list_setup.htm&language=en_US).
10. In the Related List properties pane, in the Related List field, select **Communication Subscription Consents**.
11. Save your changes.
12. To make your customized record page available to your Lightning Experience web and mobile users, click **Activate**.
    
    1. In the confirmation window, select **App, Record Type, and Profile** tab, and then click **Assign to App, Record Type, and Profile**.
    2. Select **Life Sciences Commercial**, and click **Next**.
    3. Select **Desktop and Mobile**, and click **Next**.
    4. Select **Person Account**, and click **Next**.
    5. Select **Standard User** and **System Administrator**, and click **Next**.
    6. Save your changes.
    
    You can set the page as the for all account records or as the default for a specific app.

To see this tab on the Life Sciences Cloud Mobile app, generate a metadata cache.

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")