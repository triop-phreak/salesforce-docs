---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8255a958f224f1fc3ff804f3c74b3cf1eb8fdf178b21b03c94202fc7cd1894bf
title: Enable New Visits on Home Page and Account Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_enable_on_homepage_and_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_on_homepage_and_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b0319f3c71522e2d849ccabadd6431e99bf69333e553d64dde3f2e78e31277e
description: Add the New Visit action button to the mobile app so users can create visits from the Home page and account search results.
products:
  - Life Sciences
release: "264"
---
# Enable New Visits on Home Page and Account Search

Add the New Visit action button to the mobile app so users can create visits from the Home page and account search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107414e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107414e40 ">To manage buttons, links, and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107414e40 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select Life Sciences Commercial, and then select Admin Console.
2. Select Quick and Custom Action Administration, and then select Quick Actions.
3. Select New, then configure the action.
    1. For the label, enter New Visit (or whatever label you prefer).
    2. Enter a name that's unique and matches the label, for example New\_Visit.
    3. For the location, select either Home Page or Search.
    4. For the Sort Order, enter a number to define the display priority (for example, 1).
    5. Select all of the profiles that can use this action, such as Life Sciences Field Sales Representative.
    6. For SObject, select Account.
4. Click **Save**.