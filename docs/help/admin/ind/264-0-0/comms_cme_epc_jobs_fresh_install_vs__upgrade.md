---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38909ad61dd96d54cb40a6cc4ac209f2f1302fe3e09abf9f54ae6b26eff81ce9
title: CME EPC Jobs Fresh Install vs. Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_epc_jobs_fresh_install_vs__upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_epc_jobs_fresh_install_vs__upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5194a1d61e8910d802184307bb65b76315eac3d08adac035f36568fab14bbbb
description: The EPC jobs set up the shared catalog Product Console object classes, default layouts, pricing variables, pricing plans, and bindings. The EPC jobs are available using the Vlocity CMT Administration tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CME EPC Jobs Fresh Install vs. Upgrade

The EPC jobs set up the shared catalog Product Console object classes, default layouts, pricing variables, pricing plans, and bindings. The EPC jobs are available using the Vlocity CMT Administration tab.

The following jobs are available:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e45">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e51">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e57">
            <p style="margin-bottom:0;">First Install</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e63">
            <p style="margin-bottom:0;">Upgrade to Summer '22</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e69">
            <p style="margin-bottom:0;">Upgrade to Spring '22</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e76">
            <p style="margin-bottom:0;">Upgrade to Winter '22</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e82">
            <p style="margin-bottom:0;">Upgrade to Summer '21</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e88">
            <p style="margin-bottom:0;">Upgrade to Spring '21</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128305e94">
            <p style="margin-bottom:0;">Upgrade to Winter '21</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_generate_global_keys.htm&amp;release=264.0.0&amp;type=5" title="This job creates any missing global keys and assigns them to the correct records.">Generate Global Keys</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p>Generates the missing global keys for records.</p>
            <p style="margin-bottom:0;">You must run this job before all other EPC jobs.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_delete_default_objects_and_layouts.htm&amp;release=264.0.0&amp;type=5" title="This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.">Delete Default Object Layouts</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p style="margin-bottom:0;">Deletes the layouts that the EPC create default layouts job created. Run this job if you have made changes to any layout and you want to restore the default layouts.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&amp;release=264.0.0&amp;type=5" title="This job installs or restores the default Vlocity objects and layout for object classes, including:">Install Default Vlocity Objects and Layouts</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p style="margin-bottom:0;">Using a DataPack, installs default Vlocity objects and layouts.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&amp;release=264.0.0&amp;type=5" title="This job creates default pricing variables and bindings in a fresh installation or an upgraded org.">Create Default Pricing Variables and Bindings</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p style="margin-bottom:0;">Creates default pricing variables and bindings.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_install_default_pricing_plan_data.htm&amp;release=264.0.0&amp;type=5" title="This job installs the Vlocity default Pricing Plan DataPack.">Install Default Pricing Plan Data</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p>Using a DataPack, installs the default data for pricing plans and steps. Available in ​Salesforce Industries Communications, Media, and Energy Winter '18 and later.</p>
            <p style="margin-bottom:0;">Run only if you use pricing plans.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_default_contextual_adjustment_data.htm&amp;release=264.0.0&amp;type=5" title="This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.">Create Contextual Adjustment Data</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p>Populates the required virtual object setup to control contextual manual adjustments.</p>
            <p style="margin-bottom:0;">Run only if you use contextual adjustments.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e45 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&amp;release=264.0.0&amp;type=5" title="This job will create a default time policy with start policy as purchase date and end policy as end of plan duration.">Create Default Time Policy</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e51 ">
            <p style="margin-bottom:0;">Creates a default time policy with start policy as purchase date and end policy as end of plan duration.</p>
          </td>

          <td data-label="First Install" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e57 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

          <td data-label="Upgrade to Summer '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e69 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '22" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e76 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Summer '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e82 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Spring '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e88 ">
            <p style="margin-bottom:0;">No</p>
          </td>

          <td data-label="Upgrade to Winter '21" class="slds-cell-wrap" style="vertical-align:top;" headers="d128305e94 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
      </tbody>
    </table>

Starting with the Winter '23 release, information about any EPC jobs accessible through the Vlocity CMT Administration tab are detailed in the release notes. For more information, see [Communications Release Notes](https://help.salesforce.com/s/articleView?id=ind.comms_release_notes.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following deprecated jobs also appear in the CMT Administration EPC Jobs list. Do not run them.

- EPC Create Object Classes (Deprecated): Creates a set of default Vlocity Object Class objects. To see the Object Class objects, go to the Vlocity Product Console.
- EPC Create Default Layouts (Deprecated): Creates a set of default layouts for the default Vlocity Object Class objects that the EPC create object classes job created. This job provides a default layout for viewing an object in the Vlocity Product Console. If there aren't any default layouts, going to any tab in the Product Console would result in a blank page. To see the layouts, go to the Vlocity Product Console and click Object. Click any object and then click Layout Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In ​Salesforce Industries Communications, Media, and Energy Summer '17, the EPC jobs are prefaced with EPC. In ​Salesforce Industries Communications, Media, and Energy Winter '18, they are not. Also, in ​Salesforce Industries Communications, Media, and Energy Summer '17, the first listed EPC job is EPC Create Default Vlocity Objects and Layouts, while in ​Salesforce Industries Communications, Media, and Energy Winter '18, the first listed EPC job is Install Default Vlocity Objects and Layouts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

When you are upgrading from Vlocity CMT V15 to ​Salesforce Industries Communications, Media, and Energy Summer '17 or later, if Vlocity objects and layouts previously existed on your org, before running the EPC jobs, go to the Vlocity Objects and Object Types tab and the Vlocity Object Layouts tab and delete duplicate records. For more information, see [Delete Custom Objects](https://help.salesforce.com/s/articleView?id=sf.dev_deleting_custom_objects.htm&type=0&language=en_US&release=208.16) in the Salesforce Help.

The jobs you run depend on whether you are performing a new installation or upgrading ​Salesforce Industries Communications, Media, and Energy. To run the EPC jobs, see:

- [Running Vlocity EPC Jobs for a New InstallationRunning Vlocity EPC Jobs for a New Installation](https://help.salesforce.com/s/articleView?id=ind.comms_t_running_vlocity_epc_jobs_for_a_new_installation_100824.htm&language=en_US)
- [Running Vlocity EPC Jobs for an UpgradeRunning Vlocity EPC Jobs for an Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_t_running_vlocity_epc_jobs_for_an_upgrade_136679.htm&language=en_US)
- [EPC Jobs](https://help.salesforce.com/s/articleView?id=ind.comms_running_epc_jobs.htm&release=264.0.0&type=5 "The Vlocity EPC jobs set up the Vlocity Product Console object classes, default layouts, pricing variables, pricing plans, and bindings.")