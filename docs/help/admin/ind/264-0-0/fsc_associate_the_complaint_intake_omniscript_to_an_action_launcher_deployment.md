---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83271f28e269846bdb7f56f6a2e08c4e86560c5e47fe992bfbf68fe7947c8ee3
title: Associate the Complaint Intake Omniscript to an Action Launcher Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_associate_the_complaint_intake_omniscript_to_an_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_associate_the_complaint_intake_omniscript_to_an_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a0de583fc55f6f803ad5800f9168851360755db1a1f97438de885c8427f975
description: The FSCComplaint/Intake Omniscript guides users in capturing a customer complaint.
products:
  - Financial Services
release: "264"
---
# Associate the Complaint Intake Omniscript to an Action Launcher Deployment

The FSCComplaint/Intake Omniscript guides users in capturing a customer complaint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled and Omnistudio Managed Package Runtime setting is disabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98007e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98007e63 ">To associate complaint intake Omniscript with an action launcher
              deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98007e63 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Configure an action launcher deployment for the Omniscript.
    
    Give your users quick access to the complaint intake form (Omniscript). If you have an existing action launcher deployment, add the complaint intake form to it.
    
    1. From Setup, in the Quick Find box, enter Action Launcher, and select **Action Launcher**.
    2. Click **New Deployment**, and give it a name.
    3. In Guidance to Show, select **Omniscripts**.
    4. In the Available Objects list, move **Account** to Selected Objects.
        
        The selected objects determine the objects where you can show the complaint intake form.
    5. In Select actions to add, select **/FSCComplaint/Intake/Multi-Language**.
        
        To see the Omniscript in the list, activate the Omniscript. If you created a unique Omniscript with a different name, select your customized Omniscript
    6. Next to the Omniscript, click the add icon.
    7. Save your changes.
2. Add the Omniscript to the Person Account page.
    1. In Setup, go to Object Manager.
    2. In the Quick Find box, enter Account, and then select **Account**.
    3. Click **Lightning Record Pages** and select **Account Record Page**.
    4. Click **Edit**.
    5. In the Lightning App Builder, drag the **Action Launcher** component onto the record page.
    6. In the properties pane, select the action launcher deployment that contains the complaint intake Omniscript.
    7. Save your changes.

#### See Also

- [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US)
- [Clone an Omniscript in Omnistudio](https://help.salesforce.com/s/articleView?id=004259611&type=1&language=en_US)