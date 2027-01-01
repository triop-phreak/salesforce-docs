---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1026cdf2208b98748bffeda98efccf207c33fcad17dab743a73b7069e92e01f7
title: Set Up Flows to View Consent Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_create_screen_flow_econsents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_screen_flow_econsents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 974b6c75a3bfc422ae0751a7b2c313660262d38acdb2b0c938cd436697f7831d
description: Create a screen flow in Participant Management to enable access to the end users for viewing the consent forms. With this screen flow, your end users can access and digitally sign the consent forms, acknowledging their informed consent for clinical trials.
products:
  - Life Sciences
release: "264"
---
# Set Up Flows to View Consent Forms

Create a screen flow in Participant Management to enable access to the end users for viewing the consent forms. With this screen flow, your end users can access and digitally sign the consent forms, acknowledging their informed consent for clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56289e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56289e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56289e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

These steps are provided as an example to guide you in creating a flow. Use these instructions to fit your specific requirements. For more information on how to build flows, see [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, select **Flows**, and then click **New Flow**.
2. Select Start From Scratch, then click **Next**.
3. Select the flow type as **Screen Flow**.
4. Add the elements that you want to use to the canvas.
5. To fetch new Authorization Request Records, add a Get Records element. For example, you can label it as Fetch New Authorization Request Records.
    1. In the Get Records of This Object section, select **Info Authorization Request**.
    2. In Filter Info Authorization Request Records, select **Condition Requirements as All Conditions Are Met (AND)**.
    3. Select the field as ResponseStatus, the operator as Equals, and the value as New.
6. Add a Screen element, and in the components section, find and select **Data Table**.
    1. Select the data table layout on the edit screen page, and then under Configure Data Source, select the Source Collection field as Info Authorization Request From Fetch\_InfoAuthorization\_Request\_Records.
    2. Select Row Selection Mode as Single.
    3. Click **Done**.
7. Add a Screen element.
    1. In the Components section, find and select **Consent Form List View**.
    2. Select Info Authorization Request ID, and Purpose ID.
    3. Click **Done**.
8. Activate your flow.

#### See Also

- [Clone and Activate a Flow for E-Consents](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_clone_consent_flow.htm&release=264.0.0&type=5 "Participant Management provides flows that you can use to digitize your consent management process. Clone and manage the flows so that your users can manage consent forms from an object page.")