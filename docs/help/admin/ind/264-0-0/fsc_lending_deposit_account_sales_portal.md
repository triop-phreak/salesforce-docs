---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a7e9b7088ca6c7ce834e4d17171e584b65858fda2ba7163477c5435a4dd208a
title: Create the Sales Portal for Retail Deposit Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_sales_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_sales_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb9b313d7f5a26809eaf89e83d19596984cc3dc9f08e660fb33b32aca4540b6f
description: Set up a digital self-serve portal to let customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for agent-assisted onboarding, helping your financial institution lower operational costs and onboard more customers simultaneously.
products:
  - Financial Services
release: "264"
---
# Create the Sales Portal for Retail Deposit Account

Set up a digital self-serve portal to let customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for agent-assisted onboarding, helping your financial institution lower operational costs and onboard more customers simultaneously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**.
3. Select **Financial Services Cloud Sales Portal**, and then click **Get Started**.
4. Enter a name for your site, and then click **Create**.
5. Open the newly created site, and then go to **Administration** > **Members**.
6. Under **Select Profiles**, add the **Customer Community Plus Login** profile.
7. Click **Save**.
8. In Experience Builder, click **Header (Home)**.
9. Click **Edit Default Navigation**, and then click **Add Menu Item**.
10. In the **Menu Item** section, set the following values:
    1. Set **Type** to Data Source.
    2. Set **Data Source** to Product Catalog.
    3. For **Product Catalogs**, select the catalog you created in your org.
    4. To make the menu item visible to unauthenticated users, select **Publicly Available**.
11. Click **Save Menu**.
12. When you finish configuring the portal, click **Publish**.

See also: [Customize an Experience Cloud Page for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_overview.htm&language=en_US).