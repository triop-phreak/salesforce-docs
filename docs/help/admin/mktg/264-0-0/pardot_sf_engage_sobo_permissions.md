---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2ef355d1e2562d9ebebd8ad23548e6e7c776e5b1ecf03c91e85a2060420df5b
title: Assign Send on Behalf of Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_sobo_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_sobo_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90d1343d21be0fed505a345996f6ebed03068c1dde89102296cf8f8f1b65a8dc
description: To delegate sending for campaigns in Sales Emails and Alerts, assign the appropriate permissions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Send on Behalf of Permissions

To delegate sending for campaigns in Sales Emails and Alerts, assign the appropriate permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65401e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65401e38 ">To enable custom permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65401e38 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

For the users who need access, enable the necessary permissions on their related profile.

- Send on Behalf of Another User in Engage Campaigns using Account Teams—Assign this permission to let users send as the contact or account owner when they’re a member of the same account team.
- Send on Behalf of Another User in Engage Campaigns—Assign this permission to let users send as the lead, contact, or account owner when they have write access to the lead, contact, or account they’re emailing.

#### See Also

- [Enable Custom Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_custom_perms.htm&language=en_US)