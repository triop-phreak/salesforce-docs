---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6133df42942969c69433fad39b4ced1c7d6ddb22826948e4ccc9767167ce5937
title: View Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_view_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ffdebddf642f6fa14544d0a4b26c4966dd9e6cc64fd5ac5f7e3096ab831ffb6
description: During manual deployment, the system creates the Fund Three Column Lightning, Fund Three Column Lightning, and the Fund Default Two Column Lightning record pages for Funds.
products:
  - Consumer Goods
release: "264"
---
# View Funds

During manual deployment, the system creates the Fund Three Column Lightning, Fund Three Column Lightning, and the Fund Default Two Column Lightning record pages for Funds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

The Fund Default Two Column Lightning page is deployed as part of the add-ons. Salesforce recommends that you make this lightning Fund page as the default Fund page by replacing the core. You must perform this configuration step across all the orgs. The Fund Default Two Column Lightning page for Funds provides a two-column layout, with a single related list in the main screen and charts to the right.

1. From Setup, go to Object Manager, and then find and select **Fund**.
2. To see the Lightning Record Pages tab, on the Fund page, select **Lightning Record Pages**.
3. Select Fund Default Two Column Lightning.
4. Click **Edit(View)**.
5. On the Lightning App Builder, click **Activation**.
6. On the Activation: Fund Default Two Column Lightning setup flow, select the **Org Default** tab, and then click **Assign as Org Default** to set this page as the org default.
7. On the Assign form factor page of the org default, choose **Desktop and phone** as the option to which the org default page must be assigned, and then click **Next**.
8. Save your changes.
9. You can also use the Fund Default Two Column Lightning and the Fund Lightning pages with the required App, Record Type, and Profile combinations according to project needs.