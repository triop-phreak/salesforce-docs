---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd3a35f177fd091da2eff14746ec30ac5a750822c360dd07560f36daffd3e74a
title: Assign Users to the Sales Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_assign_users_to_the_sales_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_assign_users_to_the_sales_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40b6ea979aea35a61c2804cdb18e79806760dc9c3be1997d4f32b13aa3368752
description: Ensure that a user is assigned at least one sales org.
products:
  - Consumer Goods
release: "264"
---
# Assign Users to the Sales Org

Ensure that a user is assigned at least one sales org.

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

1. From the App Launcher, find and select **Sales Organization**.
2. Select the **Related** tab.
    
    The details of all the related lists are shown.
3. Go to **User** | **New**.
    
    The New Sales Organization User page is shown.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:30.48780487804878%">
              <col style="width:69.51219512195121%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101809e112">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101809e115">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d101809e112 d101809e115 ">Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d101809e112 ">Sales Organization</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101809e115 ">Name of the sales org to which the user is added.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d101809e112 ">User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101809e115 ">Name of a user.</td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    A user assigned to multiple sales orgs can switch between different sales orgs by changing the Sales Organization setting from **My Settings** | **Personal** | **Advanced User Details**. The language postfix is automatically updated during save.
5. Save your changes.