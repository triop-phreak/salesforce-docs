---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3af446f173e23cf1dc5e1360bce491ee35d2f1caf86f74a972ee6afa7e1e946
title: Exploratory Org Capabilities in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_po_capabilites.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_po_capabilites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a36d5128c5561aa98e211c1cd21f8974b3971c015ae93b37a096aef9dca64e
description: In Tableau Next, all of an analyst's data and resources reside within their Exploratory Org. This topic details the feature and function capabilities related to Exploratory Orgs when an analyst shares a workspace within their Exploratory Org with other analysts.
products:
  - Tableau Next
release: "264"
---
# Exploratory Org Capabilities in Tableau Next

In Tableau Next, all of an analyst's data and resources reside within their Exploratory Org. This topic details the feature and function capabilities related to Exploratory Orgs when an analyst shares a workspace within their Exploratory Org with other analysts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

An analyst can create multiple workspaces in an Exploratory Org. All workspaces in an Exploratory Org can be shared with other analysts, who can have either Viewer or Editor access to the workspace. In an Exploratory Org, you share at the workspace level only. You can't share individual assets.

An Exploratory Org can have multiple owners. Each owner has the same capabilities, and all owners can see all the data and analytics assets in the Exploratory Org, including assets that other owners create or reuse. Only Tableau Next admins in the production org can create or delete an Exploratory Org.

This table shows the feature and function capabilities when an analyst shares a workspace in Tableau Next.

   
| Feature or Function | Exploratory Org Owner(s) | Viewer | Editor |
| --- | --- | --- | --- |
| Create workspace | Y | N | N |
| Create/clone dashboard | Y | N | Y |
| Create/clone visualization | Y | N | Y |
| Create/clone/extend SDM | Y | N | Y |
| Create DLO/DMO/CIO | Y | N | Y (Data Cloud architects only) |
| Create data connection | Y | N | Y (Data Cloud architects only) |
| Reuse DMO/CIO | Y | N | N |
| Reuse SDM | Y | N | N |
| Reference DLO/DMO/CIO/SDM/ visualization/dashboard | Y | N | Y |
| Edit workspace | Y | N | Y |
| Edit dashboard | Y | N | Y |
| Edit visualization | Y | N | Y |
| Edit SDM | Y | N | Y |
| Edit DLO/DMO/CIO | Y | N | Y (Data Cloud architects only, unlocked assets only) |
| Edit data connection | Y | N | Y (Data Cloud architects only) |
| Delete workspace | Y | N | N |
| Delete dashboard | Y | N | Y (on assets they created) |
| Delete visualization | Y | N | Y (on assets they created) |
| Delete SDM | Y | N | Y (on assets they created) |
| Delete DLO/DMO/CIO | Y | N | Y (Data Cloud architects only) |
| Delete data connection | Y | N | Y (Data Cloud architects only) |
| Share workspace | Y | N | N |
| Share an asset (single asset, not a workspace) | N | N | N |
| Promote an asset | Y | N | N |

No one can edit a locked asset, such as a reused DMO or SDM, including Exploratory Org owners.