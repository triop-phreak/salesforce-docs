---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b6ef5fd98df33e008ea473312851aa13e8191367e29bdbc9c8b4508d964c0f7
title: Considerations for Adding Users in Salesforce Spiff from Multiple Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_add_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 669edf36cc8fc391f401b25ed70adf69c60aa581cb2f5499fe0fd6f911a92349
description: Integrating users into Salesforce Spiff from multiple sources can lead to errors and system disruptions due to the creation of multiple user tables. Managing multiple user tables complicates user management, and plan assignments.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Adding Users in Salesforce Spiff from Multiple Sources

Integrating users into Salesforce Spiff from multiple sources can lead to errors and system disruptions due to the creation of multiple user tables. Managing multiple user tables complicates user management, and plan assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Adding users from multiple sources into Spiff can lead to significant issues, particularly when different user tables are involved. Ideally, add users from a single source. For example, if you sync users from a Salesforce connector, don’t manually upload the same users separately. Mixing user sources can cause errors, such as unrecognized `user.Id` or `rep.Id`, which can indicate conflicting user tables.

Problems occur when you add a user from a secondary source, like a manually uploaded finance user who doesn't have a Salesforce account, and you assign them to a plan. Spiff typically selects the user table with more comprehensive data, like Salesforce. But if Spiff selects the incorrect user table, operational failures can occur.

To prevent such issues, avoid assigning a user from a secondary table to any plans. Otherwise, integrate the user with the primary user table. If errors occur due to multiple user tables, unassign plans from the user in the secondary table and recalculate the data.

Additionally, problems can also occur if you manually upload a user table and then you sync to another user table. Spiff can identify the first table as the primary source incorrectly.

Admin users aren’t added to plans or teams, so syncing them through a connector isn’t required.