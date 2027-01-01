---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4289a3028d2ee948adabdfd33e407885b7a643522311ad614efee7fb535e58b6
title: Create a Salesforce Platform Event Data Action Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b587851237d00422199769682e21898759d224ea2a3af8ee3bc8fb6f3dcf7269
description: Send a data action to the core event bus to build a flow application based on a trigger generated in Data 360.
products:
  - Data 360
release: "264"
---
# Create a Salesforce Platform Event Data Action Target

Send a data action to the core event bus to build a flow application based on a trigger generated in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d254022e70">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254022e70 ">To create Salesforce Platform Event data action targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254022e70 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, navigate to the Data Actions Target tab, and click **New**.
2. Choose to create a data action target from scratch or import from data kits and packages.
3. Enter the data action target name.
    
    The Action Target API Name field is auto-filled.
4. Select **Salesforce Platform Event** for the target type.
5. Select a Salesforce Org.
6. Click **Save and Publish**.
    
    When you send an event to Salesforce Platform using a data action, Data Cloud defines the standard event DataObjectDataChgEvent and uses it for publishing messages.