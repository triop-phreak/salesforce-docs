---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3403fd1d550b7ddbdaf5fd5b17deb501c3cfadfc0432789f22379ca224a3c5c3
title: Add Routing Addresses for Email-to-Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_add_routing_addresses_for_email_to_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_routing_addresses_for_email_to_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc1fbd6cf967188e81791aaa7fcb83a74395321374fe106446b256ecdbb274db
description: Set and configure routing addresses to redirect case submissions to your organization's email services address. A case is created when the email address you specify is listed in the To, CC, or BCC fields of an email from a provider.
products:
  - Health
release: "264"
---
# Add Routing Addresses for Email-to-Case

Set and configure routing addresses to redirect case submissions to your organization's email services address. A case is created when the email address you specify is listed in the To, CC, or BCC fields of an email from a provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137524e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137524e66 ">To configure routing addresses for Email-to-Case:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137524e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Email-to-Case in the Quick Find box, then select **Email-to-Case**.
2. In the Routing Addresses list, click **New**.
3. Complete your routing address settings for cases converted from email. See the following table for help with completing the settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Settings</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Routing Name</td><td class="slds-cell-wrap" style="vertical-align:top;">The name for the routing address—for example, Provider Data Management Support. This name appears in the From field when a provider sends an email.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Email Address</td><td class="slds-cell-wrap" style="vertical-align:top;">The inbound email address for this Email-to-Case routing address. Emails sent to this address create cases using the specified settings. The email address must be unique.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Case Owner</td><td class="slds-cell-wrap" style="vertical-align:top;">Select a user or queue to override the Default Case Owner specified on the Support Settings page. For example, select a user to own cases originating from emails sent to this address.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Case Priority</td><td class="slds-cell-wrap" style="vertical-align:top;">The priority assigned to cases created from emails sent to this routing address.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Case Origin</td><td class="slds-cell-wrap" style="vertical-align:top;">The value assigned to the Case Origin field for emails sent to this routing address. For example: Email.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Case Record Type</td><td class="slds-cell-wrap" style="vertical-align:top;">The record type for which you want the case to be created. For example: Roster.</td></tr></tbody></table>
4. Click **Save**. A verification email is sent to the routing email address that you entered.
5. Confirm your email routing address by checking its inbox for a Salesforce verification email. Or click **Verify** next to the routing address on the Email-to-Case Routing Address page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can't use unverified routing addresses to send emails, and you don't get all the benefits of verified email routing addresses.
6. Return to the Email-to-Case page in Setup. In the Routing Addresses section, notice that Salesforce generated an email service address for your routing address.
7. Test your email routing address by manually sending an email to it. Verify that a case was created to track the email, and check that its default settings match the routing address settings.
8. After you add an email address as a routing address, share it with your providers. Providers can use this email address to send roster files to your organization.