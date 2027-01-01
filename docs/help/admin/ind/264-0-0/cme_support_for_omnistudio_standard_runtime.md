---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1fb051302c56c7dfac3bc251da3d853ea40328dbf49ccdabd831067bf4f984f
title: Communications, Media, and Energy (CME) Support for OmniStudio Standard Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cme_support_for_omnistudio_standard_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30ad2509539a934e2c49780d4b26394445ef8f2989e73017c210805834903e2b
description: If you're planning to use Omnistudio Standard Objects and turn off the Managed Package Runtime setting, then review these considerations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Communications, Media, and Energy (CME) Support for OmniStudio Standard Runtime

If you're planning to use Omnistudio Standard Objects and turn off the Managed Package Runtime setting, then review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for CME Managed Package</td></tr></tbody></table>

## Considerations for Using Omnistudio with Communications, Media, and Energy (CME)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">OmniStudio Version</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Managed Package Runtime Setting</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Data Model Version</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">OmniStudio Licenses</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Standard OmniStudio Content and Runtime</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Turned Off</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Permission Set Licenses</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">OmniStudio Standard</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Turned On</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Permission Set Licenses</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">OmniStudio for Vlocity</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Not Applicable</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Managed Package License</p>
            </td>

          </tr>
        </tbody>
      </table>

## Certification Status

This table lists the Communications, Media, and Energy common components and apps that currently support OmniStudio Standard with Managed Package Runtime turned off.

The turning off of the Managed Package Runtime is an org-wide setting. Before you proceed with turning off the setting, evaluate the certification status of the common components and apps that you want to work with.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CME Industry Products</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Apps</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Supports OmniStudio Standard Runtime Components</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="4" style="vertical-align:top;">
              <p style="margin-bottom:0;">CME Common Components </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">EPC </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CPQ </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">OM </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">
              <p style="margin-bottom:0;">Communications Cloud</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">ESM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">MSM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">
              <p style="margin-bottom:0;">Media Cloud</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">ASM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">SLM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">No</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="7" style="vertical-align:top;">
              <p style="margin-bottom:0;">Energy &amp; Utilities Cloud</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">SSP</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Contact Center Console</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">LASM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CAM</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Short Cycle Work</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Program Management Console</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contractor Portal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
        </tbody>
      </table>

## Supported Scenarios

Scenario 1

If you’re performing a new or fresh installation of Communications, Media, and Energy (CME) with OmniStudio Standard Objects, then review these considerations first.

Prerequisites:

- Confirm if your org uses OmniStudio Standard Objects. Refer to [Does Your Org Use Custom or Standard Objects?](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&type=5&language=en_US)
- Your org should have CME Package version 246.3 or later installed.
- Review the [OmniStudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US).

Installation

- [Install CME Package](https://help.salesforce.com/s/articleView?id=ind.comms_installation_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US) and complete all pre-installation and post-installation steps.
- Proceed to [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US).
- To install any CME apps, see:
    - [Industries Communications Application Suite](https://help.salesforce.com/s/articleView?id=ind.comms_t_industries_communications_and_media_applicationsuite_41680.htm&language=en_US)
    - [Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_energyutilities_cloud_258980.htm&language=en_US)
    - [Media](https://help.salesforce.com/s/articleView?id=ind.media_and_entertainment_cloud.htm&language=en_US)

Scenario 2

If you’re using OmniStudio standard objects with managed package runtime enabled and you want to migrate to standard runtime omnistudio components and do not have any customization on Industries CPQ app or custom components.

Prerequisites:

- Make sure that your org has CME Package version 246.3 or later installed.
- Review the [Omnistudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US).
- Make sure that the apps (for example, Media, Energy & Utilities, and other apps) are already deployed.

Installation

- Delete DefaultCPQQuoteRecordPage, Default\_Opportunity\_CPQ\_Record\_Page, and DefaultCPQOrderRecordPage Flexipages for Industries CPQ.
- Install the Industries Configure, Price, Quote (CPQ) - [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US) and Industries Order Management (OM - [Post Upgrade Steps for Order Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_winter_24.htm&language=en_US).
- Proceed with the installation of Contracts Lifecycle Management (CLM) - [OmniStudio Document Generation Considerations To Disable Managed Package Runtime Setting](https://help.salesforce.com/s/articleView?id=ind.doc_gen_omnistudio_document_generation_considerations_to_disable_managed_package_runtime_setting.htm&language=en_US).
- Install Datapack for the Product - [Install DataPack for Product Report with OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report_with_omnistudio_standard_runtime.htm&language=en_US).
- Proceed with Energy & Utilities installation.
    - Self-Service Portal and Contact Center Console - [Considerations For Using OmniStudio with Energy and Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio_ssp.htm&language=en_US).
- Communications
    - ESM - [Download and Deploy Enterprise Sales Management Datapacks (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&language=en_US)
    - MSM - [Download and Setup the Multiplay Subscription Management Datapacks](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_setup_the_multiplay_subscription_management_datapacks.htm&language=en_US).
- Media
    - ASM - [Advertising Sales Management on Managed Package](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_package.htm&language=en_US).

Scenario 3

If you have an Omnistudio license with standard objects or custom data model and have customization on the Industries CPQ app or custom components, and you are currently using managed package runtime but want to migrate to standard runtime.

Prerequisites:

- Review the migration guide: [Migrate Omnistudio Components from Vlocity Industries Managed Packages and Custom Data Model to Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_custom_objects_to_standard_objects.htm&language=en_US). Ensure you have the necessary permissions to configure Omnistudio components and Industries Flexipages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note Industries CPQ doesn't work end-to-end in this scenario. Perform some manual steps that the OMA tool doesn't handle automatically.

Installation

- Set up the [Omnistudio Assistant](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_install_oma.htm&type=5&language=en_US).
- Refer to the [Pre-Migration Steps to Complete Your Migration](https://help.salesforce.com/s/articleView?id=xcloud.os_pre_migration_steps_oma.htm&type=5&language=en_US) and complete the manual setup.

Verify that all Omnistudio components function correctly in the Standard Runtime environment.

Scenario 4

If you have not customized Industries CPQ App omnistudio components and are using managed package runtime with custom object model of omnistudio and want to migrate to standard omnistudio objects and standard runtime for the Industries CPQ App, you can deploy the out-of-the-box components directly.

Prerequisites:

- Make sure that your org has CME Package version 246.3 or later installed.
- Review the [Omnistudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US).
- Make sure that the apps (for example, Media, Energy & Utilities, and other apps) are already deployed.

Installation

- Delete DefaultCPQQuoteRecordPage, Default\_Opportunity\_CPQ\_Record\_Page, and DefaultCPQOrderRecordPage Flexipages for Industries CPQ.
- Install the Industries Configure, Price, Quote (CPQ) - [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US) and Industries Order Management (OM - [Post Upgrade Steps for Order Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_winter_24.htm&language=en_US).
- Proceed with the installation of Contracts Lifecycle Management (CLM) - [OmniStudio Document Generation Considerations To Disable Managed Package Runtime Setting](https://help.salesforce.com/s/articleView?id=ind.doc_gen_omnistudio_document_generation_considerations_to_disable_managed_package_runtime_setting.htm&language=en_US).
- Install Datapack for the Product - [Install DataPack for Product Report with OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report_with_omnistudio_standard_runtime.htm&language=en_US).
- Proceed with Energy & Utilities installation.
    - Self-Service Portal and Contact Center Console - [Considerations For Using OmniStudio with Energy and Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio_ssp.htm&language=en_US).
- Communications
    - ESM - [Download and Deploy Enterprise Sales Management Datapacks (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&language=en_US)
    - MSM - [Download and Setup the Multiplay Subscription Management Datapacks](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_setup_the_multiplay_subscription_management_datapacks.htm&language=en_US).
- Media
    - ASM - [Advertising Sales Management on Managed Package](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_package.htm&language=en_US).

The Industries CPQ App Omnistudio components are successfully migrated to the standard runtime. Your app now uses standard runtime instead of managed package runtime

.

## See Also

- [Standard OmniStudio Content and Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&type=5&language=en_US)
- [OmniStudio Standard](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)
- [OmniStudio for Vlocity](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_for_vlocity.htm&type=5&language=en_US)
- [Omnistudio Migration Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_oma_prereq.htm&language=en_US)
- [Post-Migration Manual Tasks](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_post_migrate_manual_tasks.htm&language=en_US)