---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 956db93797bbaf1d8ecb75647c962e5e6981235a61a7e662e0ab83de5285a1a9
title: Verify Caller Identity in an Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_verify_caller_identity_in_an_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_verify_caller_identity_in_an_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4c49509f1a76ef8c6dc0c777b0986c4440d05d357bbea756b754b59ad91e4e
description: Verify the identity of a caller in the Vlocity Interaction Launcher with the Verify Vlocity Action. Create a new Vlocity Action or use the Verify action from the Customer Interaction Launcher datapack.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Verify Caller Identity in an Interaction Launcher

Verify the identity of a caller in the Vlocity Interaction Launcher with the Verify Vlocity Action. Create a new Vlocity Action or use the Verify action from the Customer Interaction Launcher datapack.

![Verify Screen for Interaction Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/verifyscreen.jpg)

Download and install the Verify Action from the Interaction Launcher Sample DataPack. If not installed, download and install the Interaction Launcher Sample DataPack to install the Verify Vlocity Action. See [Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5 "Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1893e54">
              <p style="margin-bottom:0;">Required Invocation Class Name Options</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Invocation Class Name Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d1893e54 ">
              <p style="margin-bottom:0;"><code>ActionProcessService</code> creates an
                interaction record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Required Invocation Class Name Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d1893e54 ">
              <p style="margin-bottom:0;"><code>InteractionActionProcessService</code>
                creates interaction record and Interaction Topics for Policies.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Required Invocation Class Name Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d1893e54 ">
              <p style="margin-bottom:0;"><code>CustomInteractionActionProcessService</code> creates interaction
                record and Interaction Topics for Financial Accounts located in TSO.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Required Invocation Class Name Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d1893e54 ">
              <p style="margin-bottom:0;"><code>InteractionActionProcessService</code>
                creates interaction record and Interaction Topics for Asset.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Download and install the Verify action if it's not yet installed. See [Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5 "Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.").
2. Go to the Vlocity Actions tab in your org and click to open the **Verify** action.
3. Click **Clone** from the down arrow in the submenu.
4. Update Vlocity Actions Name.
5. Confirm that the Invocation Class Name is one from the table on this page.
6. Configure additional fields as needed. See [Configure a Vlocity Action](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_vlocity_action.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_important.png)
    
    Important
    
    **Link Type** must be set to Verification.
7. Click **Save**.
8. Add the action to your search widget. See [Add a Vlocity Action to an Interaction Launcher Search Widget](https://help.salesforce.com/s/articleView?id=ind.os_add_a_vlocity_action_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5 "Add Vlocity Actions to a search widget in the Vlocity Interaction Launcher. For example, add an action to the Search Results pane, or create a new Verify action by cloning an existing one.").