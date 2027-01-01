---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d0e29eb12a41a6bcb279b6ebef52164b50179e4c14ae3d49c0b56941f665088
title: Resolve Dependencies in the Marketing Cloud Intelligence Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_sbox_resolve.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_resolve.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9ed020439240a30a90c5d0adfb62debdadd0193dcb579154ed3ce89e90f5e8f
description: Sometimes an entity is dependent on another entity. For example, if you create a calculated measurement in sandbox that is based on another calculated measurement also created in sandbox, the first measurement is dependent on the second to work correctly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Resolve Dependencies in the Marketing Cloud Intelligence Sandbox

Sometimes an entity is dependent on another entity. For example, if you create a calculated measurement in sandbox that is based on another calculated measurement also created in sandbox, the first measurement is dependent on the second to work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d92390e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d92390e38 ">To manage sandbox dependencies</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92390e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![sandbox resolve dependencies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_sbox_resolve.png)

1. Go to Sandbox Mode.
2. Create a calculated measurement.
3. Click **Deploy**.

If there is a dependency, a message informs you of the dependency and that the second measurement will be added to your deployment automatically. You can either remove the measurements from the deployment action or cancel the entire deployment.