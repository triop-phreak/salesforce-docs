---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a61af88043d5e92c9275eadb9e60acd8382cc90bb4fe6afd2dc3afb6d523047
title: Set Up Flows to Prepare Participant Consent Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_create_screen_flow_subflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_screen_flow_subflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d59047fa883e482a91938948c423445b245bd8788521cf64b6f060516fda3bd
description: The electronic consent feature enables participants in clinical trials to provide their consent digitally. With this screen flow, you can help your users prepare the consent forms.
products:
  - Life Sciences
release: "264"
---
# Set Up Flows to Prepare Participant Consent Forms

The electronic consent feature enables participants in clinical trials to provide their consent digitally. With this screen flow, you can help your users prepare the consent forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187461e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187461e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187461e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

About this task

To allow users to launch the default flow that you cloned from an object page, create a screen flow and include the flow that you cloned earlier as a subflow. Then, create a quick action to launch this flow from the object page. This process is necessary if you want your users to prepare consent forms from an object page with a single click.

These steps are example to guide you in creating a similar flow. For more information on how to build flows, see [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).

1. Open Flow Builder. From Setup, in the Quick Find box, enter Flows, select **Flows**, and then click **New Flow**.
2. Select Start From Scratch, then click **Next**.
3. Select the flow type as **Screen Flow**.
4. To get the research study candidate based on the Record ID passed as input to this screen flow, add a Get Records element. For example, select the Field as Id, Operator as Equals, and Value as recordId.
5. To get the research study that’s associated with the previously fetched Research Study Candidate, add a Get Records element. For example, select the Field as Id, Operator as Equals, and Value as Research Study Candidate from Fetch\_Research\_Study\_Candidate > Research Study ID.
6. To get the Data Use Purpose records associated with the care program that you fetched the research study for, add a Get Records element. For example, select the Field as PurposeId, Operator as Equals, and Value as Research Study from Fetch\_Research\_Study  > Care Program ID.
7. Add a Screen element.
    1. In the components section, select the **Lookup** component for Data Use Purpose.
    2. Fill in the mandatory details in the Properties panel. See [Flow Screen Input Component: Lookup](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_lookup.htm&language=en_US).
    3. Include an input option on the same screen. This option helps the user decide whether to create a digital verification record or use a digital signature as consent from the participant.
    4. Select the data table layout on the edit screen page, and then under Configure Data Source, select the **Source Collection** field as Data Use Purposes from Fetch\_Data\_Use\_Purpose.
8. Add the **Review and Create Consent Records** flow that you cloned earlier as a subflow.
    1. In Set Input Values, turn on ConsentGiverId, and select the value recordId.
    2. Next, turn on DataUsePurposeId, and select the value Select Data Use Purpose > Select Purpose for Seeking Consent > First Selected Row > Data Use Prupose ID.
    3. Next, turn on isDigitalVerificationRequired, and select the value Select Data Use Purpose > Please specify if consent via user login credentials is required by checking this checkbox. If not selected, the default method for providing consent will be using a scribble pad signature.
9. To select the purpose of seeking consent, click **Run**, and then click **Next**.
10. Activate your flow.

You can create a Quick Action to launch this screen flow. To create a quick action and add the action to a page layout, see [Create Quick Actions](https://help.salesforce.com/s/articleView?id=sfdo.OFM_Create_Quick_Actions.htm&language=en_US).