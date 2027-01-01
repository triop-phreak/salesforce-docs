---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a438c139785f58047e366a7c2dd9361bf8f297528810ef9f53b763fd3daac4
title: Post-Upgrade Steps for Winter '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_post_upgrade_steps_for_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_post_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 640ce854a401e0908f5d84732cbf68c64664a5f9afbc1d44f4d1f9bfaf7ebb5c
description: Perform the steps in this section to complete upgrade tasks for Industries Communications, Media, and Energy after you have installed the managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Upgrade Steps for Winter '26

Perform the steps in this section to complete upgrade tasks for Industries Communications, Media, and Energy after you have installed the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d265863e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265863e69 ">To upgrade the CME Applications package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265863e69 "><a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_admin_all_250846.htm&amp;type=5&amp;language=en_US" target="_blank"><u>All CPQ Admin permissions </u></a></td>

          </tr>
        </tbody>
      </table>

1. Run the [Attribute Override Batch Job](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_override_batch_job.htm&language=en_US).
2. Run diagnostics to check if your configuration settings are correct:
    
    - From the Vlocity CMT Administration page, click **Check Configurations Settings**.
    - Click **Check**.
    - Review the results and make any necessary adjustments. If any items are highlighted in red, follow the on-screen instructions to troubleshoot.
        
        To return to the Vlocity CMT Administration page, click Back to dashboard.
        
        For more information, see [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&language=en_US).
3. To upgrade the Vlocity Product Designer, see [Upgrade Vlocity Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_configure_product_designer_for_cme_upgrade__2.htm&language=en_US).
4. To upgrade the Vlocity Pricing Designer, see [Upgrade Vlocity Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_configure_vlocity_pricing_designer__upgrade_.htm&language=en_US).
5. To deploy Industries CPQ in LWC.
    
    - For an org with OmniStudio Disabled: See [Deploy Industries CPQ in LWC with OmniStudio Disabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&language=en_US)
    - For an org with OmniStudio Enabled: See [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US)
6. To set up bulk operations such as bulk replacement for Change of Plans or bulk updates, see [Configure Bulk Processing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_bulk_processing_for_change_of_plans.htm&language=en_US).
7. If you use Vlocity Contract Life Cycle Management (CLM), see [Post-Upgrade Steps for CLM for Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_vlocity_clm_for_communicationsmediaand_energy_360686.htm&language=en_US).
8. If you use Industries Order Management (OM), see [Post Upgrade Steps for Order Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_winter_24.htm&language=en_US).
9. If you use Industries Digital Commerce, see [Post Upgrade Steps for Digital Commerce](https://help.salesforce.com/s/articleView?id=ind.comms_post_upgrade_steps_for_digital_commerce.htm&language=en_US).