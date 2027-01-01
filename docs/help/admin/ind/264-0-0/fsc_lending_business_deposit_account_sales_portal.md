---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b576292ad2cfcbd82b99963d3ffd724206e09087b04aa557f281735014a5048f
title: Create the Financial Services Cloud Sales Portal for Business Deposit Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_sales_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_sales_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ec743f244b40113e621437e6dc1a0e4a7de25a99a12b253c0a3c7377f7c33ea
description: Set up a digital self-serve portal to let business customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for banker-assisted onboarding, helping your financial institution lower operational costs and onboard more business customers simultaneously.
products:
  - Financial Services
release: "264"
---
# Create the Financial Services Cloud Sales Portal for Business Deposit Account

Set up a digital self-serve portal to let business customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for banker-assisted onboarding, helping your financial institution lower operational costs and onboard more business customers simultaneously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

- Review the Experience Cloud permission set and profile setup:
    - [Financial Services For Customer Community Plus Login](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_fsc_customer_community_plus.htm&type=5&language=en_US)
    - [Customer Community Plus Login profile](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_customer_community_plus.htm&type=5&language=en_US)
- [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US)

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**.
3. Select **Financial Services Cloud Sales Portal**, and then click **Get Started**.
4. Enter a name for your site, and then click **Create**.
5. Open the newly created site, and then go to **Administration** | **Members**.
6. Under **Select Profiles**, add the **Customer Community Plus Login** profile.
7. Click **Save**.
8. In Experience Builder, click **Header (Home)**.
9. Click **Edit Default Navigation**, and then click **Add Menu Item**.
10. In the **Menu Item** section, set the following values:
    1. Set **Type** to **Data Source**.
    2. Set **Data Source** to **Product Catalog**.
    3. For **Product Catalogs**, select the catalog you created in your org.
    4. To make the menu item visible to unauthenticated users, select **Publicly Available**.
11. Click **Save Menu**.
12. When you finish configuring the portal, click **Publish**.

Business customers can now access the published portal to browse deposit account products and start the intake flow.