---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57c73589f27e64fa3a4bc54576d913e26c8c5d9c93cf2ef7b26952d6b779c51b
title: Make the Insurance Service Processes Visible to Your Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_make_ins_service_processes_visible_to_your_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_make_ins_service_processes_visible_to_your_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f0eee338b03b6922ba1a8465d2d95bd7b1c5e33a2a830acdf94a4698a056851
description: Show the actions to launch the prebuilt insurance service processes on the Insurance Client Portal so that your customer community users can easily create service requests without contacting your service agents.
products:
  - Insurance
release: "264"
---
# Make the Insurance Service Processes Visible to Your Portal Users

Show the actions to launch the prebuilt insurance service processes on the Insurance Client Portal so that your customer community users can easily create service requests without contacting your service agents.

- Configure the required prebuilt insurance service processes in Salesforce.
- Add the URL path name of your Experience Cloud portal in the Service Requests component to give your portal users access to view the details of their service requests. For more information, see [Update the URL Path Name](https://help.salesforce.com/s/articleview?id=ind.fsc_admin_update_the_url_path_name.htm&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To customize and publish an Insurance client portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Be a member of the portal and have the Create and Set Up Experiences permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal and be an experience admin or publisher in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To add the Omniscripts or intake forms of these service processes, create an Action Launcher deployment. See [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleview?id=ind.create_an_action_launcher_deployment.htm&type=5).
    
     
    | SERVICE PROCESS | OMNISCRIPT |
    | --- | --- |
    | Request Insurance Proof | /FSCIns/RequestInsuranceProof/Multi-Language |
2. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
3. Next to your Experience Cloud portal, click **Builder**.
4. Click **Action Launcher**.
5. Select the deployment that you created earlier.
6. Preview and publish your changes.