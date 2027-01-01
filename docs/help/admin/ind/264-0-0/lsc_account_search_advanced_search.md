---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95fbff6c978f3da99d1fff41a22f26e8c2b31b51dc687cb9fb31f1e0a6314d97
title: Refine Account Search Results by Using Advanced Search Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_advanced_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_advanced_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94340f2d4e2cb16476297e5e027cd3550b4f8f5266d90a7d950603b189e861b
description: Enhance your search experience with advanced criteria such as account type and licenses when Search Outside Territory is insufficient for finding specific accounts. Perform targeted, attribute-based searches to locate accounts in Salesforce and in external systems.
products:
  - Life Sciences
release: "264"
---
# Refine Account Search Results by Using Advanced Search Criteria

Enhance your search experience with advanced criteria such as account type and licenses when Search Outside Territory is insufficient for finding specific accounts. Perform targeted, attribute-based searches to locate accounts in Salesforce and in external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125965e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125965e66 ">To refine account search results by using advanced search
              criteria:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125965e66 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Life Sciences Core</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

As a prerequisite for a healthcare organization (HCO) search in the mobile, make sure that users have access to at lease one account record type that's not a person account record type, such as a business account record type.

Advanced Account Search helps improve ‌performance by making relevant data easily accessible irrespective of the territory assignment.

1. From the App Launcher, find and select **Life Sciences Commercial** and then click the **Accounts** tab.
2. Select **Advanced Search**.
3. Select your search criteria, such as HCP accounts, HCO accounts, and business licenses. Then, select **Next**.
4. Enter additional criteria related to account information and address, based on the available information. The criteria can include details such as country, last name, first name, specialties, national provider identifier, city, and country code.
5. Click **Search**.
    
    Matching results from Salesforce are shown.
6. To align an account from the matching accounts in Salesforce to your territory, click **Align to Territory**.
    
    You can align only active accounts to a territory.
7. To search for accounts not available in Salesforce, click **Search in External System**.
    
    The result shows all matching results from the external system.
8. To add an account from the external system, click **Add Account Information**.
    
    The account is added to Salesforce and aligned to your territory.

If you can’t find the required account and if your admin allows creating accounts through advanced search, proceed to [create an account](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_create_account.htm&release=264.0.0&type=5 "Maintain an accurate and up-to-date collection of various accounts by creating an account for new customers. Add information related to the account that enables further communication with the account owner. You can also add affiliation and specialty records for the account.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note An advanced search is necessary before you create an account to prevent duplicate records.

- **[Create an Account](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_create_account.htm&release=264.0.0&type=5)**  
    Maintain an accurate and up-to-date collection of various accounts by creating an account for new customers. Add information related to the account that enables further communication with the account owner. You can also add affiliation and specialty records for the account.

#### See Also

- [Account Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&release=264.0.0&type=5 "Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.")