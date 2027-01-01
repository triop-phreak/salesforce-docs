---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a4e12f1fee3984986290909d18c0a8fbb3b5490936663b620bc17b8d84acf7
title: Refer Constituents from a Case or Inbound Referral to Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_refer_constituent_from_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_refer_constituent_from_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10f7c1545ad439c1b478a2343a9ec61a64d6ed7c77ed9166e9dd4ce4dcf2d077
description: Connect constituents from a case or inbound referral to network or external providers that deliver the appropriate services.
products:
  - Public Sector
release: "264"
---
# Refer Constituents from a Case or Inbound Referral to Providers

Connect constituents from a case or inbound referral to network or external providers that deliver the appropriate services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57482e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">To access cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">Public Sector Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">To access referrals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">Case Referral Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">To create provider referrals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e63 ">OmniStudio User AND Provider Management Access permission sets</td>

          </tr>
        </tbody>
      </table>

1. To refer a constituent from a case, from the App Launcher, find and select **Cases**, and then select the case. To refer a constituent from an inbound referral, find and select **Referral**, and then select the referral.
2. To open the provider referral flow, on the record page, from the actions menu, select **Create Referral**.
    
    If you don’t see the Create Referral action, contact your Salesforce admin.
    
    Under Client Details, the flow adds the constituent details from the case or the inbound referral. Under Source Record, the flow shows the case number of the case from which you opened the flow. If you opened the flow from an inbound referral, name of the referral is shown.
3. Under Provider Details, select up to three providers and provider facilities that you want to refer the constituent to.
    
    For a network provider, search for the provider and provider facility. For an external provider, enter the provider email ID and phone number.
4. Click **Next**.
5. Under Referral Details, enter a title for the referral and the required details.
6. (Optional) Upload files to give additional information to the provider.
7. (Optional) The flow lists documents attached to the source record. Select the documents that you want to attach to give the provider more context.
8. Click **Next**.
9. (Optional) Select one or more PDF templates to share information with providers. The flow fills the templates with information from client records and attaches the filled PDF to the referral.
10. Click **Next**.
11. Before creating the referral, review the information, and then click **Next**.

The flow creates the referral and shares the referral record with the providers that you selected.