---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 814340031583263f9f29d71938dbc9e29f7112ac4890a259bc9d7482822a8ff5
title: IDeferredUpdater
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ideferredupdater_654638.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ideferredupdater_654638.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e074cb809b64f5ab348dbc95f383c826e962c9f0ffbc274045d52cf2954f2e
description: Allow system interface Apex classes to get notified when it is safe to perform data a DML manipulation. Any system interface that makes changes to the database should implement IDeferredUpdater.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# IDeferredUpdater

Allow system interface Apex classes to get notified when it is safe to perform data a DML manipulation. Any system interface that makes changes to the database should implement IDeferredUpdater.

**Type**

Strongly typed

**Triggered When**

Executing a callout orchestration item triggers the IDeferredUpdater interface. This is a marker interface. The orchestrator checks if an ISystemInterface implementation supports IDeferredUpdater and then calls it when it is safe to perform DMLs.

**Called In**

The Vlocity XOM Orchestrator calls the IDeferredUpdater interface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52827e82">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52827e88">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d52827e82 ">
              <p style="margin-bottom:0;">global</p>
            </td>

            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d52827e88 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void updateDatabase();</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

**Default Implementation**

The DefaultSystemInterface implementation updates the database based on callout responses.

**Other Implementations**

None

**Input Parameters**

None

**Output Parameters**

None

**Sample Implementation**

None