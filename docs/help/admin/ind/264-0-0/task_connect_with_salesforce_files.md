---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49ad296d8613825860c09985fd871a23d60263d744325e3263f4284d81111367
title: Connect With Salesforce Files Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_connect_with_salesforce_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_connect_with_salesforce_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83004b0e94443d97caf030af32bb171da7534096b44827941d75938bfa20de21
description: Connect with the Salesforce admin account that has access to Salesforce Files.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Connect With Salesforce Files Connected App

Connect with the Salesforce admin account that has access to Salesforce Files.

1. From the Einstein Relationship Insights component, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_settings_icon.png), and then select **Settings**.
2. Under Connect Content Sources, click **Salesforce Files**.
3. Enter these details in the Configure Salesforce Files form.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d1956e59">Field</th>
              <th class="slds-cell-wrap" scope="col" id="d1956e62">Value</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Username</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">Username of the Salesforce user that you created.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Private Key for the Connected App</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">Private key associated with the certificate that you created.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Passphrase for the Private Key</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">If the private key is encrypted, then the passphrase associated with the key.
                If the key isn’t encrypted, leave this field empty.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Consumer Key for the Connected App</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">Consumer Key for Connected App. <p>To get the consumer key, from Setup, in
                  the Quick Find box, enter <kbd>app manager</kbd>, and then select
                  <strong class="uicontrol">App Manager</strong>. From the dropdown list for the Manage
                  Authentication app, click <strong class="uicontrol">View</strong>. Under API (Enable OAuth
                  Settings), click <strong class="uicontrol">Manage Consumer Details</strong>. You receive an
                  email with the verification code. Copy the code from the email, and enter the code
                  in the Verify Your Identity window. Under Consumer Details, copy the consumer
                  key.
                </p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Salesforce Org URL</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">Login pool URL that you use to log in to your Salesforce org. For most
                scenarios, the URL is https://login.salesforce.com. <p>To find your Salesforce org
                  URL, from Setup, in the Quick Find box, enter <kbd>domain</kbd>, and
                  then select <strong class="uicontrol">My Domain</strong>. Under Policies, from the Login
                  Policy options, copy the URL.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d1956e59">Daily API Request Limit</td>
              <td class="slds-cell-wrap" data-label="Value" headers="d1956e62">Daily API request limit for retrieving Salesforce Files information. The
                default limit is 100,000 files.</td>
            </tr>
          </tbody></table>

#### See Also

- [API Request Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm)
- [OAuth 2.0 JWT Bearer Flow for Server-to-Server Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_jwt_flow.htm&type=5&language=en_US)