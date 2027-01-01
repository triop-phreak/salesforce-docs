---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bde3ee7a09351822d61afceb85d580892a375edb1e9985832209501a7cc3e346
title: Connect Global Promotions Management with Marketing Cloud Engagement Business Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_org_connection_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b6d2fc65f3e0b76923c0f9409c8b56626405ddc6dda43c0caa1a623148af16
description: After you create a send classification and a package in your Marketing Cloud Engagement business unit to connect Global Promotions Management with the business unit, use the send classification and package details to connect Global Promotions Management and the business unit in the Global Promotions Management org.
products:
  - Marketing
release: "264"
---
# Connect Global Promotions Management with Marketing Cloud Engagement Business Unit

After you create a send classification and a package in your Marketing Cloud Engagement business unit to connect Global Promotions Management with the business unit, use the send classification and package details to connect Global Promotions Management and the business unit in the Global Promotions Management org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20282e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e67 ">To connect Global Promotions Management with an Engagement org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e67 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you add the connection between Global Promotions Management and an Engagement business unit, copy this information from the package that you created in the Marketing Cloud business unit for the connection:

- Authentication Base URI
- Client Id
- Client Secret

Also, keep the name of the send classification handy after you create it in the business unit for the promotion launch email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note Marketing Cloud was renamed Marketing Cloud Engagement. As we change labels in apps and content, you might find some references that haven't been updated.

1. From Setup, in the Quick Find box, enter Global Promotions Management, and then select **Marketing Cloud Integration**.
2. Enable **Global Promotions Management’s Integration with Marketing Cloud**.
3. Click **Add Connection**.
4. In the Marketing Cloud Business Unit Details section, enter the details of the business unit and the name of the send classification for referral promotion emails.
    
    The Business Unit Marketing Cloud Member ID (MID) is used to uniquely identify the business unit that you want to connect to.
5. From Connect Marketing Cloud Org With, select Global Promotions Management.
6. In the Business Unit Package Details section, enter the Authentication Base URI, client ID, and client secret of the package that you created in the Engagement business unit.
7. Save your changes.

After you save the connection, these settings are automatically created in the org:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20282e183">Setting Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20282e185">Setting Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20282e187">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e183 ">Marketing Cloud Authentication ({business unit name})</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e185 ">Named Credential</td>
            <td data-label="Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20282e187 ">Stores the client ID and the client secret of the package.</td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e183 ">Marketing Cloud Authentication</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e185 ">External Credential</td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e183 ">Marketing Cloud Authorization</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e185 ">Permission Set</td>
            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e187 ">
              <p>Provides the permissions required to create journeys in the connected Engagement
                business units for activated promotions.</p>
              <p style="margin-bottom:0;">The permission set is automatically assigned to
                the user who adds the connection.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e183 ">MarketingCloudRemoteAuthentication</td>
            <td data-label="Setting Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e185 ">Remote Site Setting</td>
            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d20282e187 ">Stores the Authentication Base URI of the package. The URI is used to make API calls
              to the connected Engagement business units.</td>
          </tr>
        </tbody>
      </table>

After you connect Global Promotions Management with an Engagement business unit, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/dropdown_icon.png), and then click **Test Connection** to check if the connection is working.

#### See Also

- [_Salesforce Help_: Business Units in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_business_units.htm&type=5&language=en_US)
- [_External Link_: How to Find Your Member ID (MID) For Your Account | Salesforce Marketing](https://salesforce.vidyard.com/watch/WEjEkkwn9onVyPYKyM6h5t)