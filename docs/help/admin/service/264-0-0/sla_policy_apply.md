---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b540af7cea264f5ce1a8ac78df318725d50d3dca3ce25584fafcd5ed9abdef
title: Apply an SLA Policy to an Entitlement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_policy_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_policy_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da33376b1eb5569deb0b6c2a481d2faf8610a54cda2e85c0b6b199f10887ddb9
description: You’ve created an SLA policy; now it’s time to use it! Apply an SLA policy to a customer’s entitlement so all support records linked to the entitlement use that policy.
products:
  - Service Cloud
release: "264"
---
# Apply an SLA Policy to an Entitlement

You’ve created an SLA policy; now it’s time to use it! Apply an SLA policy to a customer’s entitlement so all support records linked to the entitlement use that policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135161e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135161e57 ">To edit entitlements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135161e57 ">Edit on entitlements</td>

          </tr>
        </tbody>
      </table>

1. Go to the entitlement.
2. In the Entitlement Process lookup field, select the process you want to apply.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important If you’re using entitlement processes, manage customers’ work orders and cases on separate entitlements. This is because an entitlement process only runs on records that match its type. For example, when a Case entitlement process is applied to an entitlement, the process only runs on cases associated with the entitlement. If a work order is also associated with the entitlement, the process won’t run on the work order.
3. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip If you’ve set up entitlement templates, you can associate an entitlement process with a template so all entitlements created using that template automatically use the selected entitlement process.