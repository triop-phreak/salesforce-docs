---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cb493b13b9c34458af1ae8ae4b99ba473cd41972708b675a2c8315ecc911242
title: Create KPI Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_kpi_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13f0299e59a52257284d870d005fea5a43a95b32bf65df7185937c62e19662a1
description: Create a KPI set and add KPI definitions to the KPI set based on the object scope of the KPI.
products:
  - Consumer Goods
release: "264"
---
# Create KPI Sets

Create a KPI set and add KPI definitions to the KPI set based on the object scope of the KPI.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21754e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21754e66 ">To create a KPI set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21754e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **KPI Sets**.
2. Click **New**.
3. Enter a name and description for the KPI set.
4. For usage, specify whether the system uses the KPI to calculate account plan, promotion, claim, or rate-based funding (RBF).
5. To indicate that the KPI set contains promotion-dependent KPI definitions, select **Child Object Dependency**.
6. Save your changes.
7. Add a KPI definition to the KPI set.
    1. Click **New KPI Set KPI Definition**.
    2. Select a KPI definition.
    3. In Sort Order, enter the order in which the KPI appears in the set.
    4. Select the subsets that determine where the KPI definitions are shown.
        
        For example, to show the KPI in the Volume Planning Card (VPC) of a promotion, select VPC.
    5. For KPI sets used in customer business plans (CBP), in Storage Options Subset, specify the writeback subset that the KPI definition belongs to.
        
        Select **Basic** if KPI definitions are promotion independent and are calculated in the first stage of the CBP calculation. Select **Business Plan** for promotion-relevant KPIs that are calculated in the final stage of the CBP. For example, mark Baseline Volume as Basic, and Margin as Business Plan. So, when you update a KPI in the CBP, all KPIs are calculated and updated. Baseline Volume shows the accurate numbers because it’s marked as Basic and the calculations are done in the browser as soon as the updates are made. However, the number shown for Margins isn’t accurate because it’s marked as Business Plan. Click **Save and Calculate** to trigger the promotions is calculated in the CG Processing services, and only when the calculation is complete, the value for Margin is updated in the CBP.
    6. For promotion planning KPI sets, if a KPI is added to the Promotion Scenarios subset, in Sort Subset PSP, enter a number to specify the order in which the KPIs are sorted in the promotion scenarios.
    7. To copy the manual inputs of a promotion when copying the promotion to create promotions, in Manual Input Copy Mode, select **Yes**.
8. On the KPI Set details screen, click **Update Configuration**.
9. To view the KPI Set configuration, click **Show Configuration**.
10. To view the statistics of the KPI set, click **Show Summary**.