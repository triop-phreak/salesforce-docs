---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8659bfba68aec59bf954d662305a2ca6d1c2c315ce5bdfea0101544d4954a98f
title: Refer Beneficiary Constituents to Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_refer_constituent_from_provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_refer_constituent_from_provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a82e273752ee73077a7e0e516ba5a97efcdd6fc9fd467911d47d58c67a72458d
description: Search for suitable providers for a constituent who is assigned benefits. You can select up to three provider and provider facility combinations and start the provider referral flow.
products:
  - Public Sector
release: "264"
---
# Refer Beneficiary Constituents to Providers

Search for suitable providers for a constituent who is assigned benefits. You can select up to three provider and provider facility combinations and start the provider referral flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68701e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68701e63 ">To use provider search: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68701e63 ">Criteria-Based Search and Filter AND Program and Benefit Management Access AND
              Provider Management Access AND Public Sector Access permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68701e63 ">To create provider referrals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68701e63 ">OmniStudio User AND Provider Management Access permission sets</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Benefits**, and then select a benefit.
2. From the Benefit Assignment related list, click **Search Providers**.
3. Search for providers based on the relevant criteria, and select up to three provider and provider facility combinations to refer.
4. To start the provider referral flow, click **Create Referral**.
5. Under Client Details, search for and select the constituent’s account.
    
    When you enter one or more characters, the flow suggests up to 10 accounts whose names include those characters. If you don’t see the account that you’re looking for, enter more characters to improve the suggestions.
6. Under Provider Details, verify the provider and provider facilities that you selected.
7. Under Source Record, select the client record that’s the source of this referral.
    1. For Source Object, indicate if this is a case, referral or benefit assignment.
    2. Search for and select the source record. For a case, search by case number. For a referral or benefit assignment, search by name.
        
        When you enter one or more characters, the flow suggests up to 10 records that include those characters. If you don’t see the record that you’re looking for, enter more characters to improve the suggestions.
8. Click **Next**.
9. Under Referral Details, enter a title for the referral and the required details.
10. (Optional) Upload files to give additional information to the provider.
11. (Optional) The flow lists documents attached to the source record. Select the documents that you want to attach to give the provider more context.
12. Click **Next**.
13. (Optional) Select one or more PDF templates to share information with providers. The flow fills the templates with information from client records and attaches the filled PDF to the referral.
14. Click **Next**.
15. Before creating the referral, review the information, and then click **Next**.

The flow creates the referral and shares the referral record with the providers that you selected.