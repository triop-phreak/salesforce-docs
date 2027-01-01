---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9621923685394ecdf393315d37e4ff6be9b2c2a56fa15fbe9a10bf8fbcb7b7b1
title: Associate a Request Form to an Action Launcher Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_create_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_create_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 963ee19fc82bb7c58fda933460349aa85d66f2eba0e29bc228109f0f638b7528
description: After activating a service process definition, link a request form (Omniscript or screen flow) associated with the service process definition to one of the Action Launcher deployments. Agents can search for and launch this Omniscript or screen flow from a record details page using the Action Launcher component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate a Request Form to an Action Launcher Deployment

After activating a service process definition, link a request form (Omniscript or screen flow) associated with the service process definition to one of the Action Launcher deployments. Agents can search for and launch this Omniscript or screen flow from a record details page using the Action Launcher component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2819e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2819e60 ">To create an Action Launcher deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2819e60 ">Industry Service Excellence permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2819e60 ">To edit pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2819e60 ">Customize Application AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

- To launch a service process from a records details page, associate a request form (OmniScript or screen flow) associated with the service process definition to one of the Action Launcher deployments. If there are no existing action launcher deployments, create a deployment.
    
    See [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US) .
- To make the service process available to agents on the Action Launcher component on a record details page, add the Action Launcher component to the required Lightning page and select a deployment.
    
    See [Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5&language=en_US).