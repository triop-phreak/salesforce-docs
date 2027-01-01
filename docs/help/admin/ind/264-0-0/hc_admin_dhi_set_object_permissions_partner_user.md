---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 269ec994c67ebc1d7fe5b9f0d3a050175c45e1787e0b94bf7c66f24eecee58aa
title: Set Object Permissions for the DHI Partner User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_set_object_permissions_partner_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_object_permissions_partner_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802b46cd22a57bfec7f3df28c18c8e1c69989b3b17af8f53707252ec249fb99b
description: Give the DHI Partner User profile access to the quote, census, class, and catalog objects used to compare plans and generate a quote.
products:
  - Health
release: "264"
---
# Set Object Permissions for the DHI Partner User

Give the DHI Partner User profile access to the quote, census, class, and catalog objects used to compare plans and generate a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d100323e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e64 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e64 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Create the [DHI Partner User profile](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_a_partner_profile.htm&release=264.0.0&type=5 "Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need.") before you set object permissions. Attribute Definitions and Product Related Component Override use sharing defaults, so they are set in [Define Sharing Settings for DHI Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings.htm&release=264.0.0&type=5 "Set the organization-wide default external access that partner users need for quotes, census records, accounts, opportunities, and catalog data.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100323e112">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100323e115">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e112 ">
              <p>Quote</p>
              <p>Quote Line Item Related Object</p>
              <p>Group Census</p>
              <p>Group Census Member</p>
              <p>Group Census Group Class Summaries</p>
              <p>Group Class</p>
              <p>Group Class Summary</p>
              <p>Opportunities</p>
              <p>Contract Group Plan</p>
              <p style="margin-bottom:0;">Application Usage Assignment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e115 ">Create, Read, Edit, Delete</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e112 ">
              <p>Product</p>
              <p>Catalog</p>
              <p>Categories</p>
              <p>Price Books</p>
              <p>Product Component Groups</p>
              <p>Product Attribute Definitions</p>
              <p>Attribute Categories</p>
              <p style="margin-bottom:0;">Attribute Category Attributes</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d100323e115 ">Read</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select **DHI Partner User**, and then click **Edit**.
3. In Standard Object Permissions, set the access for each object in the table.
4. Save your changes.