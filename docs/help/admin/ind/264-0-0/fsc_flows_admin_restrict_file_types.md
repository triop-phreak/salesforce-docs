---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d35b81e80cf13ab38eee5cca68863b626d55d0d3d2b6fde89c9ae254e2c6e87
title: Restrict File Types to Upload in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_restrict_file_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_restrict_file_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46236c65f306a153b36b46b9cad47a53a4b834e467925601f54ebbe5972e91be
description: Files uploaded during a flow are attached to the case record that the flow creates. By default, all file types can be uploaded. You can choose which file types you want to allow.
products:
  - Financial Services
release: "264"
---
# Restrict File Types to Upload in a Flow

Files uploaded during a flow are attached to the case record that the flow creates. By default, all file types can be uploaded. You can choose which file types you want to allow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Open the flow, and double-click the screen element that contains the File Upload component.
2. In the Edit Screen window, select the **File Upload** component.
3. In the right pane, in the Accepted Formats field, enter a comma-separated list of the file extensions that users can upload.
    
    ![File Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flows_file_type.png)
4. Click **Done**, and then save your changes.