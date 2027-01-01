---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbcd5c783ddd5b2d305c0c57af1fe5c10cc6389952a2a7303e5fc24efbecc1b8
title: Set Up Your Private Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_your_private_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_your_private_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37925e80a49de08748d0cfa071cfe1ac38cfc8f6e2ccebc56bce1230cbe56619
description: Your Private Space is where your customer information is stored and where data synchronization occurs between Heroku and Salesforce. Work with your Salesforce account team to create your Private Space.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Set Up Your Private Space

Your Private Space is where your customer information is stored and where data synchronization occurs between Heroku and Salesforce. Work with your Salesforce account team to create your Private Space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20352e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">To install the managed package:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">Privacy Center</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">To allocate Heroku credits:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">Modify All Data and Privacy Center</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">To manage organization access in Heroku:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20352e34 ">Admin</td>
          </tr>
        </tbody>
      </table>

Heroku Connect requires direct user authorization, which makes single sign-on (SSO) authentication incompatible with the connection process. We recommend creating a separate integration user with SSO disabled when connecting your Salesforce org to the Heroku app.

1. Install the Privacy Center managed package, making sure to [enable MyDomain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)
    
    Important Before installing, verify that MyDomain is turned on. If you turn on MyDomain after installation, you must uninstall and reinstall the package. Upgrading doesn’t work.
2. Confirm the receipt of the Heroku welcome email, which is sent to the owner of the Heroku Data Bridge SKU included in your Privacy Center purchase.
3. To create your Heroku Enterprise Team Account and connect Salesforce to Heroku, schedule and attend your onboarding session with the Salesforce product team.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_tip.png)
    
    Tip Before the onboarding session, note your org ID and instance, the email address of your designated Heroku user, and any IP restrictions. Your Salesforce account team contacts you to confirm this information.
4. To complete the Heroku setup, schedule a short call with the product team.
5. After you access your Heroku Enterprise Team account, you can optionally add members to the team. For more information, see [Managing Enterprise Team Users and Application Access](https://devcenter.heroku.com/articles/managing-team-roles).

For more information about Heroku resources, visit [Heroku Products](https://www.heroku.com/products). Also see [Accessing your new Enterprise team](https://help.heroku.com/WSSFNDVX/how-do-i-access-my-new-enterprise-team) and [Best Practices and FAQ for Heroku Connect](https://devcenter.heroku.com/articles/heroku-connect-faq).