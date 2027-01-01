---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9990fb86973e5a9f8a35a1815e0d3d85792e7466ca21eeb2c8059f8dec464b9
title: Refresh Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_refresh_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_refresh_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f3ae06773083389a957099b1003468576c690c519cb43484fe833e0ffcd496
description: Authenticated tokens are used to manage access to individual Marketing Cloud Engagement business units. Tokens are periodically refreshed to ensure a secure connection. If a token fails to refresh, you can manually reconnect the business unit.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Refresh Authentication

Authenticated tokens are used to manage access to individual Marketing Cloud Engagement business units. Tokens are periodically refreshed to ensure a secure connection. If a token fails to refresh, you can manually reconnect the business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7264e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7264e38 ">To refresh authentication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7264e38 ">DMAdministrator License permission set, Administrator permission (mcdm_15 namespace),
              Manage Auth Providers, Modify All Data, and Customize Application</td>

          </tr>
        </tbody>
      </table>

Tokens don’t typically fail to refresh with normal use, but they can fail if an authenticated call isn’t made for 30 days or more. Authenticated calls are made during any action in Distributed Marketing that pulls back information from the Marketing Cloud Engagement business unit. For example, selecting a Quick Send message to send. If a business unit becomes disconnected, you see an error on screen indicating that there’s a problem with your Marketing Cloud Engagement authentication.

To reconnect the business unit:

1. Log out of all Marketing Cloud Engagement sessions.
2. In Salesforce, from the App Launcher, find and open **Distributed Marketing Administration**.
3. In the Business Units section, select **Update Connection Information**. The system checks the status of all added business units. If a business unit isn’t authenticated, the system displays Complete Log In in the Connection Status column.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note This update reports the status of the business unit connections and doesn’t change the business units connections.
4. Select **Complete Log In**. The system opens the associated named credential record.
5. Select **Edit**.
6. Ensure that Start Authentication Flow on Save is enabled.
7. Save your work. The system prompts you to log into Marketing Cloud Engagement.
8. Log into Marketing Cloud Engagement using your unique system user.
9. To verify authentication status, navigate to Distributed Marketing Administration, and click **Update Connection information**.