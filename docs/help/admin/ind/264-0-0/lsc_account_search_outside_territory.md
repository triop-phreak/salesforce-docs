---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e38795a7b20d5e39f001820ce1218af21e28bd22f3fea85eb19f9fee88bf342a
title: Search for Accounts and Align Accounts with Your Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_outside_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_outside_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda6528a56835ad8f99c1aaf7a3464410d30ca45ef1b1aa857247b3b59be1a61
description: Locate accounts in Salesforce outside your territory using account-related keywords. Expand the search outside Salesforce to include accounts from external sources such as an MDM or IQVIA OneKey database.
products:
  - Life Sciences
release: "264"
---
# Search for Accounts and Align Accounts with Your Territory

Locate accounts in Salesforce outside your territory using account-related keywords. Expand the search outside Salesforce to include accounts from external sources such as an MDM or IQVIA OneKey database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125793e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125793e66 ">To search for accounts and align accounts with your territory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125793e66 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Life Sciences Core</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

Online search works the same way on the desktop site and on the Life Sciences Cloud mobile app. On the desktop site, use the Search Accounts field in the Search Outside Territory window. On the mobile app, click **Search Online** on the Accounts page. Each word you enter is a separate keyword. A multi-word account name isn't treated as a phrase. For example, Acme Medical Arizona can return any account where Acme, Medical, and Arizona are all found, including when those words are in the account name, the healthcare provider, or the address.

In the mobile app, the Search field on the Accounts page is an offline search. It searches only the accounts stored on the device, and it works without an internet connection. The desktop site doesn't have this search. As the user types, the account list shows the matching accounts.

Advanced Search is a different search. It has the same experience on the desktop site and on the mobile app. A value you enter in a field, such as Account Name, is matched as you entered it. Use Advanced Search when the words in the account name need to stay together.

1. Search for accounts outside your territory.
    1. From the App Launcher, find and select **Life Sciences Commercial**.
    2. On the **Accounts** tab, click **Search Outside Territory**.
    3. Enter keywords related to the account you're searching for, like name and city, and click **Search**.
        
        All matching results within Salesforce, both within and outside your territory, are displayed.
2. To align an account from the matching accounts in Salesforce to your territory, click **Align to Territory**.
    
    You can align only active accounts to a territory.
3. To search for accounts not available in Salesforce, click **Search in External System**.
    
    The result shows all matching results from the external system.
4. To add an account from the external system, click **Add Account Information**.
    
    The account is added to Salesforce and aligned to your territory.

#### See Also

- [Account Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&release=264.0.0&type=5 "Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.")