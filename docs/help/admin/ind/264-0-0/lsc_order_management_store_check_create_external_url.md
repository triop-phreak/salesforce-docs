---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc1e354e9d40bf1abed5b2421d7e09c73beac55419023994eb78fe29f47c5553
title: Fetch an External URL for a Product Image
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_external_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_external_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ee506669be27b87c2eb024ca6f2c48b8d11109d6f8ce36795aee62238140db
description: Register or authenticate an external site so Store Check can fetch a product image from it by URL.
products:
  - Life Sciences
release: "264"
---
# Fetch an External URL for a Product Image

Register or authenticate an external site so Store Check can fetch a product image from it by URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27114e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27114e66 ">To fetch an external URL for a product image:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27114e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Store Check can fetch a product image from a site outside Salesforce, but Salesforce must first be authorized to call that site. How you authorize the call depends on whether the external site requires authentication.

1. Determine whether the site that hosts your product images requires authentication.
2. If the site doesn't require authentication, register the site in Remote Site Settings so Salesforce can call it directly. See [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US).
3. If the site requires authentication, perform these steps.
    1. Create an external credential that defines how Salesforce authenticates to the site. See [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_custom_auth_ext_cred.htm&type=5&language=en_US).
    2. Create a named credential that points to the site's URL and connects to the external credential you created. See [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US).
    3. Use the named credential's URL as the external URL for the product image.
4. Assign permission to your user.
    
    1. From Setup, find and select **Permission Sets**.
    2. Select an existing permission set, or create a new one.
    3. From the Apps section, click **External Credential Principal Access**.
    4. Click **Edit**.
    5. From the Available list, find the external credential principal you created and move it to the Enabled list.
    6. Save your changes.
    7. Go back to the permission set.
    8. Select **Manage Assignments**, and then click **Add Assignment**.
    9. Select your user, and then click **Assign**.
    
    Named credential callout tokens are encrypted and stored in the User External Credential object. Most standard permission sets and profiles include access to this object by default.
    
    For guest users, and for some custom permission sets and profiles, assign User External Credential object permissions manually. See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US).
5. Add the URL to the **Display URL** field on the product record. See [Set Up Product Images for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5 "Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.").