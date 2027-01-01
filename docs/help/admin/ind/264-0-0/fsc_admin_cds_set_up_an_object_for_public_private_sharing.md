---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b63f05c6a1f6ca26553d7a2a1d406d2412b3460c0b81f2dccf0444f497df687
title: Set Up an Object for Public and Private Sharing in Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_set_up_an_object_for_public_private_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_set_up_an_object_for_public_private_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2714fd0490e8af3cbe6894d6833290e7ee1e94793c855ab365f705a305badc35
description: It gets a little tricky when you want to share most records for an object publicly but that object also has some records that are visible only to some users. For example, a Grantmaking Experience Cloud site can show most funding opportunities to all users but it also has some funding opportunities that are available only by invitation and not publicly visible.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up an Object for Public and Private Sharing in Compliant Data Sharing

It gets a little tricky when you want to share most records for an object publicly but that object also has some records that are visible only to some users. For example, a Grantmaking Experience Cloud site can show most funding opportunities to all users but it also has some funding opportunities that are available only by invitation and not publicly visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3737e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3737e103 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3737e103 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3737e103 ">To share records by using Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3737e103 ">
              <p>Use Compliant Data Sharing System Permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Be the owner of the record OR
                have edit access on the record through CDS</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Set the organization-wide sharing defaults for the object to Private.
2. Add a field on the object that indicates if the record is public.
3. Set up criteria-based sharing rules to share the record with all Experience Cloud users when the record is set as public.
4. To share a private record, go to the record and create a participant record for the user you want to share it with.
    
    For example, add a Read-only participant record for the person you want to invite to apply for a private funding opportunity through your Experience Cloud site.

#### See Also

- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)