---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58a34ab462b661960c702611a788f4ea93024393a026423ca3babf2e3f3017b5
title: Customize the Case Origin for Banking Service Customer Assistance in WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_cust_asst_case_origin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_case_origin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 274666c83b14d1abefc26c0cd53abea2e2a8264db4fc00fdae0282b2ccce4c76
description: The Create Case action in the Banking Service Customer Assistance in WhatsApp subagents sets the Case Origin to Phone. To show WhatsApp as the origin on these cases, add WhatsApp to the Case Origin picklist, and then update the Data Mappers and Integration Procedures to pass WhatsApp in the case origin payload.
products:
  - Financial Services
release: "264"
---
# Customize the Case Origin for Banking Service Customer Assistance in WhatsApp

The Create Case action in the Banking Service Customer Assistance in WhatsApp subagents sets the Case Origin to Phone. To show WhatsApp as the origin on these cases, add WhatsApp to the Case Origin picklist, and then update the Data Mappers and Integration Procedures to pass WhatsApp in the case origin payload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250016e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250016e72 ">To modify Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250016e72 ">
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250016e72 ">Modify the Case Origin picklist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250016e72 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add WhatsApp to the Case Origin picklist.
    1. In Setup, go to Object Manager.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Origin**.
    5. In the **Case Origin Picklist Values** section, click **New**.
    6. Enter WhatsApp, and then click **Save**.
2. Clone the Data Mapper for the subagent.
    
    Clone the subagents data mapper to change the case origin value to WhatsApp. To find the Data Mapper for each subagent, see [Banking Service Customer Assistance in WhatsApp Subagents, Data Mappers, and Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_subagents_datamap_ip.htm&release=264.0.0&type=5 "Use the table in this topic to find the Data Mapper, Integration Procedure, or flow for each subagent when you change the Case Origin value for Banking Service Customer Assistance in WhatsApp.").
    
    1. From the App Launcher, search and select **Data Mappers**.
    2. Look for the subagent and its corresponding Data Mapper in the table.
    3. Select the Data Mapper and then click **Clone**.
    4. Give the cloned Data Mapper a unique name and make a note of it.
3. Set the cloned Data Mapper’s Case Origin formula to WhatsApp.
    1. In the cloned Data Mapper, navigate to the **Formula tab**.
    2. Select the **Formula component**.
    3. Update the formula so that it returns WhatsApp as the Case Origin value. For example, a formula such as `"WhatsApp"` or `IF(isCommunitySite, "Web", "WhatsApp")`.
    4. Confirm that the Formula Result Path is set as Origin.
    5. Click **Save**.
4. Create a new version of the Create Case Integration Procedure that uses the cloned Data Mapper.
    1. From the App Launcher, enter Integration Procedures and then select **Integration Procedures**.
    2. Look for the subagent and its corresponding Integration Procedure in the table.
    3. Click **Create Version**.
    4. Select the **InvokeCreateCaseConnectAPI** component.
    5. In the Remote Action panel, expand **Additional Input, Output, and Failure Response**, and then select **Additional Input**.
    6. Change the value of the key inputToRequestPayloadTransformDataMapper to the name of the cloned Data Mapper.
    7. Click **Preview** and then select **Configure Agentforce**.
    8. Click **Save** and then click **Back**.
    9. Click **Activate**.
5. Repeat the Data Mapper and Integration Procedure setup steps for each remaining subagent in the [Banking Service Customer Assistance in WhatsApp Subagents, Data Mappers, and Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_subagents_datamap_ip.htm&release=264.0.0&type=5 "Use the table in this topic to find the Data Mapper, Integration Procedure, or flow for each subagent when you change the Case Origin value for Banking Service Customer Assistance in WhatsApp.") table.