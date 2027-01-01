---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8431b8f916e66ea5281422eef764a3dab7d41d6c35a6daf1e0c2fb4f43a4de3d
title: Authorize Referrals for Providers in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_authorize_referral.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_authorize_referral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38b5cead1b697d489dce87393df541dd439586f992f58a6507d25e5fc82cdb7a
description: Review referral authorization requests and authorize a provider to serve a constituent.
products:
  - Public Sector
release: "264"
---
# Authorize Referrals for Providers in Public Sector

Review referral authorization requests and authorize a provider to serve a constituent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54605e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54605e63 ">To authorize referrals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54605e63 ">
              <p>Case Referral permission set</p>
              <p>AND</p>
              <p>Program and Benefit Management Access
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Provider Management Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Referrals**, and then select the referral that you want to authorize.
2. Click **Authorize Referral**.
    
    If you don't see the Authorize Referral button, work with your Salesforce admin to make sure that they have configured referral authorization. See [Configure Referral Authorization](https://help.salesforce.com/s/articleView?id=ind.psc_configure_referral_authorization.htm&release=264.0.0&type=5 "Use the Authorize Referral for Provider Salesforce flow to enable caseworkers to authorize the service delivery by a provider. The flow updates a referral's authorization status. It also shares the benefit assignment record related to the referral and the account of the benefit assignment enrollee with the provider user. The provider user can then easily track service delivery as benefit disbursements against the benefit assignment. Make sure that caseworkers have the appropriate permissions to run the flow, and configure a custom action to initiate the flow.").
    
    Success and failure messages of a referral's authorization are available on Chatter. Make sure that the Salesforce admin has configured Chatter feeds. See [Enable Chatter Feeds for Providers](https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_enable_chatter.htm&release=264.0.0&type=5 "Turn on Chatter feed tracking for these objects so that record updates are available in a feed on the record page: Benefit Assignment, Benefit Schedule, Benefit Session, Referral. Also, enable Chatter on the provider site so that providers can view the feeds.").