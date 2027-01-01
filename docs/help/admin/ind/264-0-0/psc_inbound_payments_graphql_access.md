---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3532234fa2a31eb60a599cdb2bb3b23b249d0eb561ff71c31107f5af01f68462
title: Turn On GraphQL API Access Controls for Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_graphql_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_graphql_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051341ef5294e061e439a3fd161d183e0d34db2172153cb35452a7186cca7833
description: Allow GraphQL queries for portal users so that Inbound Payments pages in Experience Cloud return eligible fees.
products:
  - Public Sector
release: "264"
---
# Turn On GraphQL API Access Controls for Portal Users

Allow GraphQL queries for portal users so that Inbound Payments pages in Experience Cloud return eligible fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56765e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56765e60 ">To turn on API access controls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56765e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important Inbound Payments pages in Experience Cloud rely on GraphQL queries. If you don't turn on GraphQL API access for portal users, Salesforce blocks those queries and the pages show zero items.

1. From Setup, in the Quick Find box, enter API Access Controls, and then select **API Access Controls**.
2. Turn on GraphQL API access for portal users.
3. Save your changes.

Payment pages in Experience Cloud load eligible items.