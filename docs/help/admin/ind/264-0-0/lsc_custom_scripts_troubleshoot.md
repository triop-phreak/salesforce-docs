---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d02d799c9afba393065bdefad533922bd7103ba0ba355d70bd0a447caa205b6
title: Troubleshoot Custom Scripts for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 595ae9cd7974aa3e7bd7c479a29835f154a45f36e1082b559d83237d41532875
description: To troubleshoot and debug custom scripts for Life Sciences Customer Engagement, use Chrome Developer Tools. The Console tab shows log information, while the Network tab helps monitor network requests, responses, and performance.
products:
  - Life Sciences
release: "264"
---
# Troubleshoot Custom Scripts for Life Sciences

To troubleshoot and debug custom scripts for Life Sciences Customer Engagement, use Chrome Developer Tools. The Console tab shows log information, while the Network tab helps monitor network requests, responses, and performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Prior to the Summer ' 26 release, if you used db.query in Life Sciences Custom Scripts with any custom object API name ending in \_\_c or \_\_mdt, the execution engine automatically prepended the managed package namespace lsc4se\_\_ to it. For example, querying My\_Validation\_Bypass\_\_mdt internally became lsc4se\_\_My\_Validation\_Bypass\_\_mdt, which failed because the object didn't exist under that namespace. The Summer '26 release introduced a db.noNs\_query(entity whereClause) method that skips the namespace prefixing.You can use this alternative method until you upgrade your mobile app to the Summer '26 release.

## Troubleshoot in the Console Tab

Troubleshoot custom scripts from the Chrome Developer Tools Console tab.

1. Open Chrome Developer Tools.
2. Go to the Console tab.
3. Review the output for custom scripts.
    
    Custom scripts can use these messages to provide insights into script execution, variable values, and debugging information.
    
    - `console.log()`
    - `console.warn()`
    - `console.error()`
4. To investigate specific issues, filter the logs by type.
    
    For example, filter by Error, Warning, or Info.

## Troubleshoot Network Requests and Responses

Troubleshoot custom scripts from the Chrome Developer Tools Networks tab. When a custom script makes asynchronous calls, you can monitor these requests in the Network tab.

1. Open Chrome Developer Tools.
2. Go to the Network tab.
3. To monitor network activity, look for requests that are related to your custom script and how it queries or retrieves data.
4. To inspect requests and responses, click a specific network request and review its details, including the headers, payload, and response.
5. To show data returned by the server, select the Response tab from within a network request.
    
    The data returned by the server can help you debug issues that are related to data retrieval.