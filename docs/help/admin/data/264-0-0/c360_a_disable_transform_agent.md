---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c16d7d17f241fc9d9813b3a2413d12be8d8f8b55e722523c22cd494907f7de4b
title: Disable the Transform Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disable_transform_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disable_transform_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0900b1d15ab1ce284d05b597fcebccbeedeece93d717cfa2732a21d454b1e20f
description: Control whether the Data 360 Transform Agent is active and accessible in your org.
products:
  - Data 360
release: "264"
---
# Disable the Transform Agent

Control whether the Data 360 Transform Agent is active and accessible in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d255544e71">User Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255544e71 ">To disable a transform agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255544e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360 Setup, go to Feature Manager.
2. Find Transform Agent and click **Disable**.

The agent is no longer accessible to your users. To re-enable the agent, click **Enable**.