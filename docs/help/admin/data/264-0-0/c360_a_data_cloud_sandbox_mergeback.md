---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 187af6862d33e6721cb90e44d85a57719d0687a8cc07cb75533c087466a6c8f1
title: Deploy Direct-DMO Customizations to Production with Sandbox Mergeback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_sandbox_mergeback.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_mergeback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e4f25c4809e21dfd857b1907822e1f2675aacf56ee3c9ad809b2632676fecd9
description: Starting in Winter '26, you can package and deploy customizations containing direct data model object (DMO) relationship metadata from sandbox to production environments.
products:
  - Data 360
release: "264"
---
# Deploy Direct-DMO Customizations to Production with Sandbox Mergeback

Starting in Winter '26, you can package and deploy customizations containing direct data model object (DMO) relationship metadata from sandbox to production environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d144262e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144262e69 ">To deploy Data 360 changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144262e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

This process is specifically for deploying direct-DMO custom lookup fields from sandbox to production orgs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important If your Lightning Page contains a dynamic related list, do not change the activation status of the page. Activating a page during this process prevents you from installing this new change set.

1. In your sandbox org, open Setup and navigate to Outbound Change Sets.
2. Create a new change set.
3. Add foundational CRM metadata, such as custom objects and custom fields, as well as Data 360 metadata in the form of a data kit. In this change set, you must manually configure the metadata type [`FieldSrcTrgtRelationship`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_fieldsrctrgtrelationship.htm) for your desired direct-DMO relationship.
4. In the Change Set Components section, click **View | Add Dependencies**. Then, add your direct-DMO custom lookup field to the changeset.
5. Navigate to the target org and open the Inbound Change Sets list.
6. In the Change Sets Awaiting Deployment section, deploy your change set. If the deployment is successful, you can mergeback CRM customizations that reference the relationships you added.
7. If needed, [deploy the installed data kit in your target org](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5&language=en_US).
8. Create a new outbound change set and add your customizations. .
9. Upload the changeset to the target org.
10. Install the changeset in the target org.