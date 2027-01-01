---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8241d8e451da50fefafc842f8900ecd6849f81e6bbe896c16cfdec5969a1d74
title: Add Flows to the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e8350d486cfc0e316bd69e83f2a379f74df75414270792ae65b9437aa4b375
description: Guide your team through mobile flows in which they can view information, create and update records, and trigger input-based actions.
products:
  - Field Service
release: "264"
---
# Add Flows to the Field Service Mobile App

Guide your team through mobile flows in which they can view information, create and update records, and trigger input-based actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37658e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37658e78 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37658e78 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37658e78 ">To run flows from the app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37658e78 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

One quick and recommended way to accelerate adding flows is by installing the optional, and free, [Field Service Starter Kit](https://appexchange.salesforce.com/listingDetail?listingId=a0N3u00000ONhw2EAD&tab=e). The Starter Kit is a Salesforce Labs managed package containing Flow Templates that you can enable and use immediately or customize to tailor fit to your company’s specific use case. The kit contains 13 features that you can easily install and test in a sandbox environment and roll out to your users. The features are grouped into three families – Status-Based features, Mobile Notifications, and General Flows.

The Starter Kit is a great way to get started adding flows to Field Service. See the [Field Service Starter Kit Simple Implementation Guide](https://appexchange.salesforce.com/partners/servlet/servlet.FileDownload?file=00P4V00000rVdtGUAS) for a good introduction to the features in the kit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Salesforce Labs solutions like the Salesforce Field Service Starter Kit app aren’t official Salesforce products and don’t have Salesforce official support. The [Field Service Starter Kit group](https://trailblazers.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F94S000000Gy9I) on the Trailblazer Community is the place to post your questions and get answers.

But, before you begin, learn how to build flows and connect them to the Field Service Mobile app.

- **[Considerations for Using Flows in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow_considerations.htm&release=264.0.0&type=5)**  
    Review flow considerations before using flows in the Field Service mobile app.
- **[Build Flows for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow_build.htm&release=264.0.0&type=5)**  
    Create, activate, and manage flows for the Field Service mobile app in the drag-and-drop Flow Builder.
- **[Connect a Flow to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow_connect.htm&release=264.0.0&type=5)**  
    You can set up an app extension that connects a flow to the Field Service Mobile App.