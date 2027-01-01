---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e601fd42f97f6bcfc5d33223a2942fab14f101ad3380a2dd3782428d173d260
title: Add the Service Catalog Attributes Lightning Component to the Case Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_sva_case_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_sva_case_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c2d54ea3b549ce472e8719ae790653291bb624f169a1904a164c33f9bda2fe
description: Give case handlers immediate visibility into all the data attributes submitted during a request so they can effectively process and fulfill it.
products:
  - Financial Services
release: "264"
---
# Add the Service Catalog Attributes Lightning Component to the Case Record Page

Give case handlers immediate visibility into all the data attributes submitted during a request so they can effectively process and fulfill it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243935e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243935e75 ">To add the component to the page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243935e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. Click **Lightning Record Pages**, and then select **Case Record Page**.
4. Click **Edit**.
5. In the **Components** tab, locate the ECM Service Catalog Attributes component and drag it onto the record page.
6. Save your changes, and then activate the page, if necessary.

The ECM Service Catalog Attributes component renders data according to the sections and data attributes that you configured for a service process in Unified Catalog.