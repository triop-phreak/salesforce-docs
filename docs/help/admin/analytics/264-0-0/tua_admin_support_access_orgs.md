---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c972eb0499830da76026756da99df75f87a458a0790d52cadec50cb7b0952f1
title: Grant Salesforce Support System Admin Access to Exploratory Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_support_access_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_support_access_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: accc544bd793eb142bf81f42f3bde40f4ed8cf0d1a60586a552a1e32cbe4411b
description: Grant Salesforce Support temporary system administrator access to an Exploratory Org so that support staff can investigate and resolve issues. Control which Exploratory Orgs a support user can access and set an expiration date for that access.
products:
  - Tableau Next
release: "264"
---
# Grant Salesforce Support System Admin Access to Exploratory Orgs

Grant Salesforce Support temporary system administrator access to an Exploratory Org so that support staff can investigate and resolve issues. Control which Exploratory Orgs a support user can access and set an expiration date for that access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20487e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20487e54 ">To configure Salesforce Support access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20487e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

Exploratory Orgs are isolated workspaces that belong to individual users. By default, no one—including Salesforce employees—can log in to an Exploratory Org as the system admin user. Enabling this feature gives Salesforce Support admin-level access to investigate issues that aren't visible from the user's own login. Customers and Exploratory Org owners can't log in as the system admin user; that restriction remains in place. Salesforce Support must sign in through your production org before accessing an Exploratory Org.

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under General Settings, click **Tableau Next Features** and select the Exploratory Org section.
3. Turn on **Salesforce System Admin Support**.
    
    This org-level setting controls the feature for your entire org. When it's turned off, Salesforce Support can't log in to any Exploratory Org as the system admin user, regardless of other settings.
4. From Administration, go to Settings and select **Users**.
5. Select a user, then configure that user's available Exploratory Org and the expiration date for Salesforce Support access.
    
    When the expiration date passes, Salesforce Support access to the user's Exploratory Orgs ends automatically. To extend access, update the expiration date in the user's settings.
6. In your production org, go to Settings and select **Grant Account Login Access**.
7. Verify that Salesforce.com Support has access for the required period.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example

A user reports that data in their Exploratory Org appears incorrect and can't be corrected from the user's own view. After you complete these steps, Salesforce Support logs in to the Exploratory Org as the system admin user, inspects the issue at the admin level, and makes corrections directly.

Salesforce Support doesn't receive a notification when you grant access and won’t see the Exploratory Org option until all conditions are active. The login succeeds once the org-level setting is turned on, per-user access is configured, and production org access is granted. Support can access the Exploratory Org by opening production and accessing the Exploratory Org through it.