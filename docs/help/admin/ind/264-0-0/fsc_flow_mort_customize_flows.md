---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb910fc3986e273ff04f9c6ebc9b60af30311ece9a24c2baffa232ff9f7019f9
title: Customize Standard Flow Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_mort_customize_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_mort_customize_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f737bd1df125277937a9880c09d66d690fec98df4d590a555aaf672492f0fb90
description: The mortgage flows in Financial Services Cloud are installed as standard flow templates. You can customize any of the flows to suit your business needs.
products:
  - Financial Services
release: "264"
---
# Customize Standard Flow Templates

The mortgage flows in Financial Services Cloud are installed as standard flow templates. You can customize any of the flows to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79676e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e72 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e72 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e72 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e72 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

The Borrower Information and Assets and Liabilities mortgage flows rely on the Borrower Information Subflow and the Assets and Liabilities Subflow respectively. If you want to create a custom version of any flow that relies on a subflow, create the custom subflow, create the custom main flow, and then update the references to the custom subflow in the custom main flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Mortgage flows can’t be paused, so you can’t add Wait elements when customizing mortgage flows.

To customize a flow, create a flow based on the standard template flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the list of templates, select the template that you want to customize, and click **Create**.
4. Customize the flow according to your business requirements, and then save your changes.
5. Activate the flow.
    1. In the list of flows, click the name of the new flow.
    2. Under Flow Versions, next to the latest version of the flow, click **Activate**.

Make sure that your Actions and Recommendations deployment exposes your customized mortgage flows instead of the standard flow templates. Also, specify your customized mortgage flows in the flow elements or flow-type quick actions that you use to expose your mortgage flows to borrowers in Communities.

#### See Also

- [Provided Flow Screen Components](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_upgrade_guide.meta/financial_services_cloud_upgrade_guide/fsc_admin_mort_deploy_actions.htm)
- [Update Community Pages](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_upgrade_guide.meta/financial_services_cloud_upgrade_guide/fsc_admin_mort_update_comm_pages.htm)