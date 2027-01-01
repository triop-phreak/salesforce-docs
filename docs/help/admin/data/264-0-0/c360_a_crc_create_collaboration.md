---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc82ef344580296b61749e10f8934d81b48c1be6b8aaba8ea77bdb5fda23a3e3
title: Create a Clean Room Collaboration and Invite a Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_create_collaboration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_collaboration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc5022d2bd969ecd85ba43a483dbec6bb77699362ad4d6eaab12f98ba2e2f656
description: To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.
products:
  - Data 360
release: "264"
---
# Create a Clean Room Collaboration and Invite a Provider

To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25737e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25737e67 ">To create a collaboration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25737e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Clean Rooms tab.
2. Under Collaborations, click **New**
3. Select the data space ‌where you want to create the collaboration.
4. Select the provider and the use case that you want to collaborate on.
5. If you received a key from the provider, enter it in the Provider Verification Key field.
6. Choose how to map your data, and click **Next**.
    
    You can’t edit an existing template, so if you don’t have a mapping that fits the requirements, create one.
7. Select the mapped template that you want to use or map your data.
    1. Select your role for the use case that you’re mapping data for.
    2. Select the collaboration query.
    3. Select a data space and the data model object.
8. Click **Next**.
9. Name the collaboration and add an optional description.
    
    The name and description appear on your and the provider’s list of collaborations. Use a unique and descriptive name to identify the collaboration easily.
10. Click **Save** to send the provider an invitation to the collaboration.

When you create the collaboration, Data 360 adds the `Clean_Room_Audit_Log` DMO to your data space. The DMO stores the details about the queries run on your data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If your provider uses AWS Clean Rooms instead of Data 360, the provider accepts this invitation in AWS Clean Rooms, not in Data 360. You manage the collaboration and run queries in Data 360 against the aggregated data. See [Collaboration with an AWS Clean Rooms Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_with_aws_provider.htm&release=264.0.0&type=5 "As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.").