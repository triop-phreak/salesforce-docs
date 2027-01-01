---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31c7a97a42354a35ed24c1cb074901e9fa10a10ce3f3986dc167c44709fa2b9e
title: Customize a Prepackaged Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_create_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09b0b5cfe8ab4afb06555fa689bf4f0d113bc65b297dfbd5ae060762e91bb802
description: The flows in the package are installed as standard flow templates. You can clone a template and customize it to suit your business processes.
products:
  - Financial Services
release: "264"
---
# Customize a Prepackaged Flow

The flows in the package are installed as standard flow templates. You can clone a template and customize it to suit your business processes.

### Required Editions

Before you begin, customize the Create Service Request subflow and link it to the case record type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the list of templates, select the template that you want to clone, and click **Create**.
4. Replace the original Create Service Request subflow with the customized subflow that you linked to the case record type.
    1. On the Elements tab, drag the Subflow element on the canvas.
    2. In the search box, enter the name of the new subflow, and then select it.
    3. Enter the required details, and set the input values as they are in the original Create Service Request subflow.
    4. Click **Done**.
    5. Delete the original Create Service Request subflow. Then connect your new subflow to the source and target elements that the original Create Service Request subflow was connected to.
5. Customize the flow according to your business requirements, and then save your changes.
6. Activate the flow.
    1. In the list of flows, click the name of the new flow.
    2. Under Flow Versions, next to the latest version of the flow, click **Activate**.

Now create a quick action for the flow.