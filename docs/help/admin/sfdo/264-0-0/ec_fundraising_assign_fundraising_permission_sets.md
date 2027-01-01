---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55bd255dc00db014b572959f93aa7b9fdab3c3acda6aad233fff85a4659c4a4
title: Assign Fundraising Permission Sets in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_assign_fundraising_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_assign_fundraising_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb990ceb7a335629ac8d0ab2c9fd26d274d33a874baaf7cf8db7d3179fce5cdf
description: Provide users with the access that they need to use Fundraising features.
products:
  - Education Cloud
release: "264"
---
# Assign Fundraising Permission Sets in Education

Provide users with the access that they need to use Fundraising features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80081e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d80081e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d80081e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

- Assign the Fundraising permission set or permission set groups to the appropriate users. See [Fundraising Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5 "Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.")
- Assign the Marketing User permission to the fundraisers who create and manage campaigns.
- To use an integrated third-party application (for example, a donation platform) that accesses Fundraising objects, assign the Fundraising Access permission set to the API Integration user.
- To make all fields across the objects readable by all users, set the organization-wide sharing settings default for Fundraising objects to Public Read Only, or for greater access, Public Read/Write.

See Also:

- [Fundraising Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_standard_objects.htm)
- [Fundraising Fields on Other Objects](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_fields_standard_objects.htm)