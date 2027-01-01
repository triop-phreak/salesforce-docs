---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5543720c3395f0ad69621b83e9e485653b6c296fe79fe1e63071c841d7392785
title: Identity Type for External Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_identity_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_identity_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf63815254ebdedbdef4809108e1d1f4de599082a07073b3bcea943ae823c877
description: On the external data source configured for Salesforce Connect, the Identity Type field specifies whether your organization uses one set or multiple sets of credentials to access the external system. Each set of credentials corresponds to a login account on the external system.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Identity Type for External Data Sources

On the external data source configured for Salesforce Connect, the Identity Type field specifies whether your organization uses one set or multiple sets of credentials to access the external system. Each set of credentials corresponds to a login account on the external system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

If you select **Named Principal**, your organization uses only one login account on the external system.

If you select **Per User**, your organization uses multiple login accounts on the external system. Each of your users can have a unique set of credentials, or you can group your users—for example, by function or business unit—and have each group share a set of credentials. After you grant user access to the external data source through permission sets or profiles, users can set up and manage their own authentication settings for the external system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note For an external data source with **Per User** Identity Type, site members in Experience Cloud can’t set up their own credentials. However, as an admin you can set up and manage each user’s authentication settings for external systems from Lightning Experience or Salesforce Classic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107518e98">To access the external system’s...</th>
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d107518e101">The system uses the credentials that are
            defined in the...</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="To access the external system’s..." class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e98 ">
            <p>Data</p>
            <p style="margin-bottom:0;">(search or view external objects)</p>
          </td>

          <td data-label="The system uses the credentials that are defined in the..." class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e101 ">External data source definition</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e101 ">User’s personal authentication settings for the external
            system</td>

        </tr>
        <tr class="">
          <td data-label="To access the external system’s..." class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e98 ">
            <p>Metadata</p>
            <p style="margin-bottom:0;">(sync to create external objects)</p>
          </td>

          <td data-label="The system uses the credentials that are defined in the..." class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e101 ">External data source definition</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107518e101 ">External data source definition</td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip Train your users on how to set up their authentication settings for external systems. Make sure that they know which credentials to enter for each external system. If you’re using OAuth 2.0, test the OAuth flow for potentially confusing prompts or redirects, and train your users as needed. OAuth flows vary, depending on your external system, authentication provider, and specified scopes.

#### See Also

- [Define an External Data Source for Salesforce Connect Cross-Org Adapter](https://help.salesforce.com/s/articleView?id=platform.xorg_add_external_data_source.htm&release=264.0.0&type=5 "Set up a connection from your subscriber org to another Salesforce org so your users can access its data through external objects.")
- [Define an External Data Source for Salesforce Connect—OData 2.0 or 4.0 Adapter](https://help.salesforce.com/s/articleView?id=platform.platform_connect_add_external_data_source.htm&release=264.0.0&type=5 "Connect your Salesforce org to data that’s stored in an external system, such as SAP® NetWeaver Gateway, Microsoft Dynamics® NAV, or IBM WebSphere®.")
- [Define an External Data Source for Salesforce Connect—Custom Adapter](https://help.salesforce.com/s/articleView?id=platform.apex_add_external_data_source.htm&release=264.0.0&type=5 "Connect your Salesforce org to any data anywhere via a Salesforce Connect custom adapter that you create with the Apex Connector Framework.")
- [Grant Access to Authentication Settings for External Data Sources](https://help.salesforce.com/s/articleView?id=platform.external_permsets_profiles.htm&release=264.0.0&type=5 "For external data sources that use per-user authentication, grant users access through permission sets and profiles, so users can set up and manage their own authentication settings for accessing the external system.")
- [Store Authentication Settings for External Systems](https://help.salesforce.com/s/articleView?id=platform.external_authentication.htm&release=264.0.0&type=5 "You or your administrator can set up and manage your authentication settings for external systems. With valid authentication settings, you can access external systems from within your Salesforce org.")