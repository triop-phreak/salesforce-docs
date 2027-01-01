---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b351b53adbd750eba39df6cc8b4beea24917c11aac07da57008972122a739e5
title: Connect Referral Marketing with a Marketing Cloud Engagement Business Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_org_connection_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_org_connection_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d97bc0142c9ac68e2f2abdc2b38ee434d3b550472634e87f9e34f6d74bf1a4dd
description: Create a send classification and a package in your Marketing Cloud Engagement business unit to connect Referral Marketing with the business unit. Then, use the send classification and package details to connect Referral Marketing and the business unit in the Referral Marketing org.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Connect Referral Marketing with a Marketing Cloud Engagement Business Unit

Create a send classification and a package in your Marketing Cloud Engagement business unit to connect Referral Marketing with the business unit. Then, use the send classification and package details to connect Referral Marketing and the business unit in the Referral Marketing org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21868e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e72 ">To connect Referral Marketing with a Marketing Cloud Engagement org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

Before you set up the connection between Referral Marketing and an Engagement business unit, copy this information from the package that you created in the business unit for the connection:

- Authentication Base URI
- Client Id
- Client Secret

Also, keep the name of the send classification that you created in the business unit for referral emails handy.

1. From Setup, in the Quick Find box, enter Referral Marketing, and then select **Marketing Cloud Integration**.
2. Turn on Referral Marketing’s Integration with Marketing Cloud.
3. Click **Add Connection**.
4. In the Marketing Cloud Business Unit Details section, enter the details of the business unit.
    
    The Business Unit Marketing Cloud Member ID (MID) is used to identify the business unit that you want to connect to.
5. In the Business Unit Package Details section, enter the Authentication Base URI, client ID, and client secret of the package that you created in the Engagement business unit.
6. From Connect Marketing Cloud Org With, select **Referral Marketing**.
7. In the Communication Details section, enter the name of the send classification for referral promotion messages. The sender profile of the send classification that you select is used to send referral promotion messages.
8. To add more communication channels, click **Add Channel**.
9. Select a channel type, and enter the channel ID and channel alias.
10. Save your changes.

After you save the connection, these settings are automatically created in the org:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21868e209">Setting Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21868e211">Setting Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21868e213">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e209 ">Marketing Cloud Authentication ({business unit name})</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e211 ">Named Credential</td>
            <td data-label="Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21868e213 ">Stores the client ID and the client secret of the package.</td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e209 ">Marketing Cloud Authentication</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e211 ">External Credential</td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e209 ">Marketing Cloud Authorization</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e211 ">Permission Set</td>
            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e213 ">
              <p>Provides the permissions that you require to create journeys in the connected
                Engagement business units for activated promotions.</p>
              <p style="margin-bottom:0;">The permission set is automatically
                assigned to the user who adds the connection.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e209 ">MarketingCloudRemoteAuthentication</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e211 ">Remote Site Setting</td>
            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d21868e213 ">Stores the Authentication Base URI of the package. The URI is used to make API calls
              to the connected Engagement business units.</td>
          </tr>
        </tbody>
      </table>

After you connect Referral Marketing with an Engagement business unit, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_dropdown.png), and then click **Test Connection** to check whether the connection is working.

#### See Also

- [_Salesforce Help_: Business Units in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_business_units.htm&language=en_US)
- [_External Link_: How to Find Your Member ID (MID) For Your Account | Salesforce Marketing](https://salesforce.vidyard.com/watch/WEjEkkwn9onVyPYKyM6h5t)