---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7a3fb1afa83974dc08caabebddb1910cd07b041299f73cbfd3a0b9aa3a746c3
title: Create a Vanity URL for Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_vanity_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_vanity_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec34313e3b8c346af18bce155238ba6dce6738baefc91c427b326ee63031ed4
description: You can assign a vanity URL on different marketing assets. Open a landing page, file, custom redirect, or email preference center page in Account Engagement to customize its vanity URL.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Vanity URL for Assets

You can assign a vanity URL on different marketing assets. Open a landing page, file, custom redirect, or email preference center page in Account Engagement to customize its vanity URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88700e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88700e41 ">To create a vanity URL for an asset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88700e41 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the asset that you want to edit.
2. Choose a tracker domain.
3. In the Vanity URL field, enter a value.
    
    Use dashes instead of spaces.
4. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

These vanity URLs paths are valid. The tracker domain is go.example.com, and the path (bolded) is what you enter for the vanity URL.

- go.example.com/**winterevent**
- go.example.com/**winterevent.html**
- go.example.com/**events/winterpromo**

#### See Also

- [Add a Tracker Domain in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_add_tracker_domain.htm&release=264.0.0&type=5 "Use a tracker domain in Account Engagement to rewrite links and vanity URLs for tracking. To set up a tracker domain, work with an IT partner or a hosting provider to edit CNAME records.")
- [Visitor Tracking for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_parent.htm&release=264.0.0&type=5 "To collect activity data and give visitors a seamless experience, set up tracker domains and add Account Engagement tracking code to your web pages. When you create marketing assets, you can choose which tracker domain you want to use for vanity URLs and link rewriting.")