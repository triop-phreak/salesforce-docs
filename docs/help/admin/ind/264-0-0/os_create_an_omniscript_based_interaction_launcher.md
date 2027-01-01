---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36be0d6efdfa225cd2167cc628917849b11994498cf0082a5ecb4e8b9aba6105
title: Create an OmniScript-Based Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_an_omniscript_based_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_an_omniscript_based_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a376663ea443a6d64a607c82cb8175d862f46816265bf1a3726610285e3622ae
description: Create an OmniScript-based Interaction Launcher to enable an OmniScript to launch an Interaction Launcher flow. Clone the sample OmniScript included with the Customer Interaction DataPack.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an OmniScript-Based Interaction Launcher

Create an OmniScript-based Interaction Launcher to enable an OmniScript to launch an Interaction Launcher flow. Clone the sample OmniScript included with the Customer Interaction DataPack.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7802e35">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7802e35 ">
              <p style="margin-bottom:0;">Available beginning with the Vlocity Insurance and Health Winter '19.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before You Begin

- You must install the Customer Interaction DataPack which has a sample OmniScript that must be customized to create and use Customer Interaction records. The included OmniScript sample launches the Account record after verification. See [Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5 "Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.").

1. In your org, go to the Vlocity OmniScript Designer tab, and click to open the Interaction Launcher OmniScript included in your Interaction Launcher Datapack. For example, **AccountSearch**.
2. Click **Create Version**.
3. With Script Configuration selected, in the Properties panel, leave **Type** as **Interaction Launcher**.
4. Update the **SubType** with a name that includes the name of the sObject, such as ContactSearch.
5. In the first OmniScript Step, update the search fields as needed. For example, if your new OmniScript does a search for Cases, add case related fields, and update the Step name. See [OmniScript Element Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_element_reference.htm&type=5&language=en_US).
6. Update the data source by changing the **DataRaptor Interface** name. See [DataRaptor Extract Action](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action.htm&type=5&language=en_US).
7. (Optional) Customize additional elements and script configurations as needed.
8. Click **Save**.
9. Click **Activate**.

Add your OmniScrupt-based Interaction Launcher to the Utility Bar of your Console app. See [Add the Vlocity Interaction Launcher to a Console App](https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5 "Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.").

#### See Also

- [Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5 "Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.")