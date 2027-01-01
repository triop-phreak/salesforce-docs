---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52368f870ca468668b64999fa2e30452d80cd71797f5460bf63a1ca6f5e27c2d
title: Configure Unified Catalog for Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_self_service_unified_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_self_service_unified_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f9541fffb1f34fdaeaa1abe533b86055e99daa2d86e88c104566dfac371f0d
description: Set up the Unified Catalog in the Financial Services Client Portal to display service processes in a single place, so your users can easily find, manage, and reuse them. Assign user permissions and configure sharing settings to grant access to product records. Map integration procedures to centralize product ID management without updating individual processes, and add the Service Catalog Attributes component to display service request details on the Case record page.
products:
  - Financial Services
release: "264"
---
# Configure Unified Catalog for Financial Services Client Portal

Set up the Unified Catalog in the Financial Services Client Portal to display service processes in a single place, so your users can easily find, manage, and reuse them. Assign user permissions and configure sharing settings to grant access to product records. Map integration procedures to centralize product ID management without updating individual processes, and add the Service Catalog Attributes component to display service request details on the Case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Financial Services Cloud</span> license, UnifiedCatalogAddOn license, and UnifiedCatalogCommunityUserAddOn license are enabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">LWR </a>Experience Cloud Sites</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d301260e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d301260e89 ">To configure settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d301260e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Assign Unified Catalog Admin permission to users.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user, and then click **View Summary**.
    3. Under the Permission Sets section, go to the Permission Set Assignments.
    4. Click **Add** to include Unified Catalog Admin permission.
    5. Save your changes.
2. [Enable the Omnistudio Metadata setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US&type=5).
3. [Turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).
4. Give Experience Cloud site users access to Product records by using sharing settings.
    1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
    2. Click **Edit**.
    3. Set **Public Read Only** as the organization-wide defaults for your guest user for all Product objects.
    4. Save your changes.
5. [Create a Service in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.uc_create_a_service_in_unified_catalog.htm&language=en_US).
6. Map the product ID in the centralized mapping integration procedure.
    1. Open the integration procedure called by your Omniscript's CreateCase integration procedure action element.
    2. Select the **InvokeCreateCaseConnectAPI** component.
    3. Expand the Additional Input, Additional Output, and Failure Response section.
    4. In the Additional Input tab, locate the svcCatalogItemDefApiName key.
    5. Copy the value associated with this key.
    6. From the App Launcher, find and select Integration Procedures.
    7. Open the ServiceProcess\_MapServiceNameToProductId integration procedure.
    8. Click the dropdown menu next to Save, and then click **Create Version**.
    9. Select the **ServiceNameToProductIdMap** component.
    10. In the Element Value Map section, locate the key that matches your svcCatalogItemDefApiName.
    11. Update the value for that key with your specific product ID.
    12. Save your changes.
    13. Activate the integration procedure.
7. Add the ECM Service Catalog Attributes to the Case record page.
    1. Edit a case record page in Lightning App Builder.
    2. Drag the **ECM Service Catalog Attributes** component onto the page.
    3. Save your changes, and then activate your page.
8. Configure field-level security for the Used For field on the Product object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Product, and then select **Product**.
    3. Select **Fields & Relationships**.
    4. Select **Used For**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for the profiles.
    6. Save your changes.
9. [Deploy Pre-Configured Service Processes in Financial Services Client Portal](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_service_processes.htm&language=en_US) to add pre-configured service processes in the portal’s action launcher component.