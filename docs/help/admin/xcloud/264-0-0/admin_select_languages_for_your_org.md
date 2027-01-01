---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fb46d32fec23a5521c94b735864f408f50055e1e37796da2e41e2dabf3b14fa
title: Select Languages for Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_select_languages_for_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9245331dae1822afc8da3757f4146f68166d2dd9c1a80b81e024829c8132d8e4
description: Choose the languages available to your users.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Select Languages for Your Org

Choose the languages available to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137220e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137220e42 ">To view Language Settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137220e42 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137220e42 ">To change Language Settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137220e42 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, select **Language Settings**.
2. If you wish to enable end-user languages, check **Enable end-user languages**.
    
    All end-user languages are populated into the Available Languages list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Unchecking **Enable end-user languages** unchecks **Enable platform-only languages** and removes all end-user languages and platform-only languages from the Available Languages and Displayed Languages list. You can’t uncheck this option if any end-user language or platform-only language is your org’s default language or in use by any user.
    
    While end-user languages display within the Salesforce application, Help and Setup are not translated into these languages.
3. If you wish to enable platform-only languages, check **Enable platform-only languages**.
    
    All platform-only languages are populated into the Available Languages list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Unchecking **Enable platform-only languages** removes all platform-only languages from the Available Languages and Displayed Languages list. You can’t uncheck this option if any user is currently using a platform-only language or you selected a platform-only language as your org’s default language.
    
    No default translation is provided for platform-only languages.
4. To make a language available to your end users, select the language in the Available Languages list. Click the right arrow under **Add**.
    
    The language is added to the Displayed Language list.
5. To make a language unavailable to your end users, select the language in the Displayed Language list. Click the left arrow above **Remove**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Displayed languages that appear in gray are currently used by your company, users, or both. They cannot be removed.
6. Click **Save**.