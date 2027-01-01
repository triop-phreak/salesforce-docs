---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e92ebf4fff435ccc975e7ddf23eea8b44a772ce60baa3f51d7451f8baf10007b
title: Create a Named Credential for External Callouts in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1d7ba3703c4528f45ca9f96f133e2af4392868d2062588b9ec1aa73ff575906
description: Named credentials enable system integrators to store the credentials of the external systems to which callouts are made. In case of publishers, system integrators must create a named credential for the external ad server instance or the middleware that connects Salesforce and the external ad server instance. For example, if media planners check ad placement availability and sales reps send ad campaign orders to the publisher’s external ad server instance, the system integrator must create a named credential for the external ad server.
products:
  - Media
release: "264"
---
# Create a Named Credential for External Callouts in Advertising Sales Management

Named credentials enable system integrators to store the credentials of the external systems to which callouts are made. In case of publishers, system integrators must create a named credential for the external ad server instance or the middleware that connects Salesforce and the external ad server instance. For example, if media planners check ad placement availability and sales reps send ad campaign orders to the publisher’s external ad server instance, the system integrator must create a named credential for the external ad server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107566e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107566e65 ">To create and manage named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107566e65 ">
              <p>Manage Named Credentials</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Applications</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a named credential for your external system.
    
    See [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&language=en_US).
2. Provide users access to use named credentials to make external callouts.
    
    See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US)