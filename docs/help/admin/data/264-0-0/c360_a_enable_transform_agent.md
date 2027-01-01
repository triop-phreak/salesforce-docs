---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae914200c2a2208ff04543d4f90bd395479f3aed5586bb09dd88ae3b2d642b88
title: Enable the Transform Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_transform_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_transform_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b73aa7fd0ff6539b868a0bb1d9e567f6b28a89e229d17c1f8d5ba642b22a26
description: Turn on the Transform Agent so users can create, run, and manage batch data transforms in natural language.
products:
  - Data 360
release: "264"
---
# Enable the Transform Agent

Turn on the Transform Agent so users can create, run, and manage batch data transforms in natural language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d58909e71">User Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58909e71 ">To enable the transform agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58909e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Agent invocations consume Flex Credits, Einstein Requests, or Data 360 credits, depending on the action. Creating and running data transforms also consumes Data 360 credits according to your transform run type and data volume. Monitor usage in Setup under Flex Credits Usage and your Data 360 billing views.

## Assign Permissions

Assign a Data 360 standard permission set to every user who needs the Transform Agent. The permission set controls what the user can do with data transforms through the agent:

- For full access (create, run, update, schedule, cancel, retry, and delete transforms): Assign Data Cloud Architect, Data Cloud Activation Manager, Data Cloud Activation Specialist
- For view-only access (see lists, details, status, schedule, and run transform history): Assign Data Cloud User

## Enable the Feature

1. In Setup, go to **Einstein Setup**.
2. Enable the **Turn on Einstein** toggle.
3. In Data 360 Setup, go to **Feature Manager**.
4. Find Transform Agent and click **Enable**.