---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b431b2f9b1bba41a0f5ddceca43dbb16a75e38a33f2a04ea7dc67046ecc03658
title: Deploy and Configure the Microsoft 365 Word Add-In for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_deploy_addin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_deploy_addin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd452f612eecdb086b0cae9354a645ac416bd1b9cc6acc1d1550fac003305e35
description: Salesforce admins can centrally deploy the Contracts Connector for Word to all or selected users. After it's deployed, users can access and start using the add-in in Microsoft 365 Word.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Deploy and Configure the Microsoft 365 Word Add-In for Salesforce Contracts

Salesforce admins can centrally deploy the Contracts Connector for Word to all or selected users. After it's deployed, users can access and start using the add-in in Microsoft 365 Word.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To use a guided setup to integrate Microsoft 365 and Azure, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75026e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75026e81 ">To deploy and insert the add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75026e81 ">User without admin privileges in Azure</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75026e81 ">To add the add-in to your Microsoft 365 Word:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75026e81 ">Microsoft 365 Word User</td>

          </tr>
        </tbody>
      </table>

You can deploy the add-in from the Microsoft 365 admin center, see [Deploy add-ins in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-deployment-of-add-ins?view=o365-worldwide), or search for the add-in app in Microsoft AppSource. Salesforce recommends deploying the add-in from the admin center.

1. Deploy the add-in from Microsoft AppSource.
    1. Log in to your Microsoft 365 account.
    2. Go to the [Salesforce Contracts Connector for Word](https://appsource.microsoft.com/en-us/product/office/wa200005096?tab=overview) page.
    3. Click **Get it now**.
    4. Enter your details, and click **Get it now**.
        
        The Microsoft 365 admin center opens.
2. [Insert Salesforce Contracts Connector for Word Add-In App into Microsoft 365 Word.](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_sf_connector_for_word_add-in_app_into_microsoft_365_word.htm&type=5&language=en_US)

#### See Also

- [Centralized Deployment Compatibility Checker](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/centralized-deployment-of-add-ins?view=o365-worldwide#centralized-deployment-compatibility-checker)