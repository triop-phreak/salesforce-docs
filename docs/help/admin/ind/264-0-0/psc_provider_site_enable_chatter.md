---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99107434204aaaf8ca510e1ff4e497d20b77392846a5ceafd519cda8592af659
title: Enable Chatter Feeds for Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_site_enable_chatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_enable_chatter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0756968ebf72b292ac0d5861fb2974f03d911bfcd3f9423632042a082bb4e45d
description: "Turn on Chatter feed tracking for these objects so that record updates are available in a feed on the record page: Benefit Assignment, Benefit Schedule, Benefit Session, Referral. Also, enable Chatter on the provider site so that providers can view the feeds."
products:
  - Public Sector
release: "264"
---
# Enable Chatter Feeds for Providers

Turn on Chatter feed tracking for these objects so that record updates are available in a feed on the record page: Benefit Assignment, Benefit Schedule, Benefit Session, Referral. Also, enable Chatter on the provider site so that providers can view the feeds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Chatter Feed Tracking

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103671e83">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e83 ">To view the feed tracking Setup page:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e83 ">View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e83 ">To customize the fields tracked in the feeds:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e83 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Chatter, and then select **Feed Tracking**.
2. From the list of objects, select **Referral**.
3. Select **Enable Feed Tracking**.
4. Select **Authorization Status**, and any other fields that you want to track.
5. Similarly, enable chatter feed tracking for the other objects.
6. Save your changes.

## Enable Chatter on the Provider Site

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103671e191">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e191 ">To customize an Experience Cloud site:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103671e191 ">
                <p>Be a member of the site AND have the Create and Set Up Experiences
                  permission</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Be a member of the site AND be an experience admin, publisher, or
                  builder in that site AND have the View Setup and Configuration permission</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. Select **Administration**, and then select **Preferences**.
4. Under General, give guest users access to public Chatter API requests.
5. Save your changes.