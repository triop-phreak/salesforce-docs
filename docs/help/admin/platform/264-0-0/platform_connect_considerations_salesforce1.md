---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148e8a7b3195a9cba395abe73f4f749e4589d67d543253c9de23fc86267ed492
title: Salesforce Connect Support for the Salesforce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_considerations_salesforce1.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_salesforce1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcb9c8ec805872c16af008585dbd3f9644a105954c833513e48c87cce9a954e1
description: You can view and search external objects from the Salesforce mobile app, Salesforce on the go!
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Salesforce Connect Support for the Salesforce App

You can view and search external objects from the Salesforce mobile app, Salesforce on the go!

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

As with custom objects, external objects must be assigned to tabs that users can access, and object permissions must be granted via profiles or permission sets. When you search for an external object, click **More** in the Recent section to view the search results.

When external objects are used with Salesforce for iOS and Salesforce mobile web on iOS devices, you must select **Enable Search** in the associated external data sources. Only then external objects appear in these apps. This requirement doesn’t apply to custom adapters for Salesforce Connect.

#### See Also

- [Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app.htm&type=5&language=en_US)
- [Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_about.htm&release=264.0.0&type=5 "Salesforce Connect provides seamless integration of data across system boundaries by letting your users view, search, and modify data that’s stored outside your Salesforce org. For example, perhaps you have data that’s stored on premises in an enterprise resource planning (ERP) system. Instead of copying the data into your org, you can use external objects to access the data in real time via web service callouts.")
- [Salesforce Platform Features Supported by Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations.htm&release=264.0.0&type=5 "Salesforce Connect provides seamless integration with the Salesforce Platform and enables users to view, search, and modify external object data.")