---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e90203d34e119baeeeaf1994185904c7e66f311820a7a60163a6dcf0c8c9faa7
title: Create a Visitor Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_filters_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_filters_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 567e12ce55e1dde19d496f502b3e2a02145f0833f1aa0ba990ad32c2ba347483
description: Admins can create a visitor filter based on an IP address or hostname.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Visitor Filter

Admins can create a visitor filter based on an IP address or hostname.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22592e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22592e38 ">To create a visitor filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22592e38 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open the Filters page.
    - In Account Engagement, select **Admin** | **Automation Settings** | **Visitor Filters**.
    - In the Lightning app, select **Account Engagement Settings** | **Automation Settings** | **Visitor Filters**.
2. Click **+Add Filter**.
3. Name the filter.
4. Choose a filter type.
5. Enter a value for the filter. You can use wildcards to exclude a range of IP addresses or subdomains.
    
    For example:
    
    - Entering 198.168\* filters out visits from IP addresses that begin with 192.168
    - Entering \*.pardot.com filters out visits from hostnames that end with .pardot.com
6. Click **Create Filter** to save.