---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d58c77c9b0f078718eeba7e99bc24cfcc14e3afb65ede411a9675ce44064a1c
title: Redeploy a Data Kit When Its Data Graph Is Deployed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_redeploy_datakit_for_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_redeploy_datakit_for_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0938908cacec9feb898f45f6e89d36557fb4c22fdc5902e7a39188ca852c0ee8
description: When you redeploy a data kit that contains an already-deployed data graph, Data 360 leaves the data graph unchanged and marks it as successful. This process ensures that the overall data kit deployment succeeds. The data kit version can change between deployments, and the new version might or might not include data graph changes. In either case, the redeployment doesn’t fail.
products:
  - Data 360
release: "264"
---
# Redeploy a Data Kit When Its Data Graph Is Deployed

When you redeploy a data kit that contains an already-deployed data graph, Data 360 leaves the data graph unchanged and marks it as successful. This process ensures that the overall data kit deployment succeeds. The data kit version can change between deployments, and the new version might or might not include data graph changes. In either case, the redeployment doesn’t fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62153e71">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62153e71 ">To redeploy the data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62153e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To redeploy the data kit:

1. From Setup, in the Quick Find box, enter Data Kits, and then select **Data Kits**.
2. Open the data kit, and click **Data Kit Deploy**.
3. In the Deploy window, enter the required org ID.
4. Click **Deploy**.
5. On the Deployment History tab, monitor the deployment status

When deployment finishes, the existing data graph and the overall data kit deployment show a successful status.