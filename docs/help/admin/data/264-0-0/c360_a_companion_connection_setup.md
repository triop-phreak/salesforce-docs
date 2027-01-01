---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1219e24b3c5f34e85256b65b2938585ab268bc85f75f958e89cbaa3468b818ce
title: Set Up a Data Cloud One Companion Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_connection_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef17b2daff60b2e12cca7c462560da6901e235e95e76ace1185300c7450b62c
description: Establish a Data Cloud One Companion connection between the Data 360 org and another Salesforce org. You can't create a companion connection to a Salesforce org that's already connected to another Data 360 via a companion connection. You also can't connect a sandbox org to a production org.
products:
  - Data 360
release: "264"
---
# Set Up a Data Cloud One Companion Connection

Establish a Data Cloud One Companion connection between the Data 360 org and another Salesforce org. You can't create a companion connection to a Salesforce org that's already connected to another Data 360 via a companion connection. You also can't connect a sandbox org to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d45513e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45513e67 ">Set up the connection from the home org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45513e67 ">
              <p>Standard System admin profile AND</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission
                set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45513e67 ">Authorize the connection from the companion org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45513e67 ">Standard System admin profile</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

The connection must be initiated from the home org. When prompted during setup, log in to the companion org by using System Admin credentials.

Before you set up a companion connection:

- Plan your Data 360 architecture strategy.
    
    - Review [Data 360 Architecture Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_architecture_strategy.htm&language=en_US&type=5) for architectural considerations.
    - Choose a home org where Data 360 is provisioned.
    - Choose a companion org. (A Salesforce org that already has Data 360 provisioned can't be connected as a companion org). If your intended companion org already has Data 360, deprovision Data 360 on that companion org first. See [Convert a Data 360 Home Org to a Data Cloud One Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_home_org_for_dcone.htm&language=en_US&type=5).
- Verify that the companion org you're connecting has a Data Cloud One Companion license. If not, add one by using Your Account.
- Configure the domain settings in the home org and companion org to support the connection.
- Confirm that both orgs have API access and allow the Salesforce IP range. See [Salesforce IP addresses and domains to allow](https://help.salesforce.com/s/articleView?id=000384438&language=en_US&type=1).

If you don't want users to log in to your org through your instanced URL, go to the My Domain page in Setup and select Don't redirect for your instanced URL in the redirections section.

When you create a Data 360 companion connection, a standard Salesforce CRM org connection is also created. If you already have a Salesforce CRM connection to the org that you're connecting, the standard connection's name is updated to match the companion connection's name.

To initiate the connection, use the following steps.

1. From the Setup menu in the home org, select **Data Cloud Setup**.
2. Select **Data Cloud One**, and click **New**.
    
    If you reached your org's maximum number of companion org connections, use Your Account in the home org to add a Data Cloud One Additional Connection license, and then try again.
3. When prompted during the connection process, log in to the companion org with System Admin credentials.
4. Review the org summary to confirm that you're connecting to the correct org, and click **Next**.
5. Select one or more data spaces to share with the companion org, and click **Next**. Metadata is synced only in data spaces that you share with this companion org. If no data spaces are shared, metadata isn't ingested or synced.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you’re not sure which data space to use, or if you want to set up a new data space to share, you can skip this step and complete it later. However, your connection isn’t complete until you share at least one data space.
6. Review the access that the connection grants between orgs. To approve the connection, click **Connect**.

When you create a Data 360 companion connection, a standard Salesforce CRM org connection is also created. If a Salesforce CRM connection to the org already exists, it's upgraded to a Data Cloud One companion connection with the same name.

- **[Tagging, Policies, and Access in Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_governance.htm&release=264.0.0&type=5)**  
    Data Cloud One uses the same tagging, policy creation, and access management as the rest of Data 360, with added specifications. For both tagging and policy creation in Data Cloud One, the home org functions as a standalone org that can perform further syncing.
- **[Objects Shared with Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_shared_objects.htm&release=264.0.0&type=5)**  
    Data model objects (DMOs) and calculated insights objects (CIOs) in shared data spaces are shared with the companion org. You can reference data from these objects with Data 360 features and use the data with platform features, such as Flow and related list enrichments.
- **[Metadata Ownership in Connected Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_metadata_ownership.htm&release=264.0.0&type=5)**  
    An object is owned by the org in which it originated, even when it's shared with Data 360 or from Data 360 to other connected orgs. You can only edit or delete data in the org that owns it.
- **[Understand Data Spaces in Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_in_companion_orgs.htm&release=264.0.0&type=5)**  
    Metadata is synced only between a Data 360 home org and its connected companion org when the metadata is part of a data space that is shared with the companion org. Metadata syncing enables companion orgs to reference data in Data 360 objects in shared data spaces.

#### See Also

- [_Salesforce Help_: Manage Your Salesforce Account](https://help.salesforce.com/s/articleView?id=xcloud.users_checkout.htm&type=5&language=en_US)
- [_Salesforce Help_: Data 360 Standard Licenses and Editions](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US)