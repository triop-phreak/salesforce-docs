---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19731d7e2d7f871cc385ed032bff266d6b77307bc24cbc4c651bdb44a882454c
title: Associate the Dispute Intake OmniScript to an Action Launcher Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_associate_the_dispute_intake_os_to_an_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_associate_the_dispute_intake_os_to_an_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5724563baa6cf52b6b8d316eef4c06f6a7d1718f191990a132f7678a924c0f54
description: The FSC/TransactionDisputeManagement OmniScript guides users in capturing a customer dispute request. Service representatives can launch this Omniscript from the record details page of a person account to capture a dispute request.
products:
  - Financial Services
release: "264"
---
# Associate the Dispute Intake OmniScript to an Action Launcher Deployment

The FSC/TransactionDisputeManagement OmniScript guides users in capturing a customer dispute request. Service representatives can launch this Omniscript from the record details page of a person account to capture a dispute request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141834e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141834e69 ">To associate the dispute intake OmniScript to an action launcher deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141834e69 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

- Enable the OmniStudio Metadata setting. For more information, see [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
- Disable the OmniStudio Managed Package Runtime setting. For more information, see [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).

1. Configure an action launcher deployment for the OmniScript.
    
    Give your users quick access to the dispute intake form (OmniScript). If you have an existing action launcher deployment, add the dispute intake form to it.
    
    1. From Setup, in the Quick Find box, enter Action Launcher, and select **Action Launcher**.
    2. Click **New Deployment** and give it a name.
    3. In Guidance to Show, select **OmniScripts**.
    4. In the Available Objects list, move **Account** to Selected Objects.
        
        The selected objects determine the objects where you can show the dispute intake form.
    5. In Select actions to add, select **/FSC/TransactionDisputeManagement/English**.
    6. Next to the OmniScript, click the add icon.
    7. Save your changes.
2. Add the OmniScript to the Person Account page.
    1. In Setup, go to Object Manager.
    2. In the Quick Find box, enter Account, and then select **Account**.
    3. Click **Lightning Record Pages** and select **Account Record Page**.
    4. Click **Edit**.
    5. In the Lightning App Builder, drag the **Action Launcher** component onto the record page.
    6. In the properties pane, select the action launcher deployment that contains the dispute intake OmniScript.
    7. Save your changes.