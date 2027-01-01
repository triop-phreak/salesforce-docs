---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 751883f86e62dbafcce1af2f0be6f610635cc93c57e33be0ec2bb77991c5de47
title: Tracked Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_tracked_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_tracked_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 687aa9de860fbe39fc5f6638e38ff13e5e99b9ab2422844c5a7ee2571e265a54
description: A tracked object is a standard or custom object that's synced to mobile devices as a database table.
products:
  - Consumer Goods
release: "264"
---
# Tracked Objects

A tracked object is a standard or custom object that's synced to mobile devices as a database table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

A tracked object is a standard or custom object that is synced on mobile devices as a database table. Tracked objects are stored as custom settings and define the configuration to track an object. A SOQL Where clause specifies the records to sync. An empty Where clause indicates that all records are synced on all devices. The scope for a tracked object is the set of records within an associated SOQL query result set.

Tracked objects use configuration concepts to determine recipients of data. A configuration is the collection of tracked object configurations, named fetch tree configurations, named queries, and sync option settings. A configuration has an identifier string and can be used for different tracked object configurations based on users, profiles, or roles. A tracked object is always associated with a single parent configuration (Standard). You can’t change the parent configuration. However, you can create two levels of child configurations from a Standard configuration. Tracked objects are copied from the parent configuration.