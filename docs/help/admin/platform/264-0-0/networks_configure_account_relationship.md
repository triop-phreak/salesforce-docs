---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24b2124dfe4d6f369c4edb689318fceb6dc7af94abc6f8a7428f46e44c59f810
title: Create an Account Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_configure_account_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_configure_account_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ee8b063f3a7b6f25352b58ca8df78ef32237deda17fc21af3009484cbb89b3
description: When you’ve created an account relationship data sharing rule, assign it to an account relationship to begin sharing.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create an Account Relationship

When you’ve created an account relationship data sharing rule, assign it to an account relationship to begin sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52066e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52066e81 ">To create and manage Account Relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52066e81 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">You must be a member of the
                Experience Cloud site</p>
            </td>

          </tr>
        </tbody>
      </table>

The following fields define the account relationship:

 
| Field Name | Description |
| --- | --- |
| Name | The name of the account relationship. We suggest including both account names and the type of relationship they have. |
| Account From | The account that is gaining access to another account’s data. |
| Account To | The account that is giving access to their records to another account. |
| Account Relationship Type | This field defines the type of sharing rule this account relationship can access. It’s the field that associates the account relationship to the account relationship sharing rule. If the Account Relationship Type picklist value that you need is not available, go to the Account Relationship Type field definition page on the Account Relationship object Settings page and create a picklist value. |

1. To view the accounts that are sharing data, add the Account To and Account From related lists to the Account page layout.
    1. From Setup, enter Account in the Object Manager Quick Find box.
    2. Go to **Accounts** | **Page Layouts** | **Account Page Layout**.
    3. Click **Edit** and go to the Related List tab.
    4. Drag Account To and Account From related lists to the Account page layout.
    5. Save your changes.
2. Go to a partner account, scroll to the **Account Relationship** related list, and click **New** to create an account relationship.
3. Enter the account who is sharing their data in the Account To field. Enter the account that is gaining access to the data in the Account From field. The Account Relationship Type value must match the Account Relationship Type value in the account relationship data sharing rule.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example If Northern Trail Outfitters wants to share their leads with Cloud Kicks, they create this account relationship.

![Account Relationship details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_relationship.png)

Learn more about account relationships in this video.