---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc6778088f67ed2a0ec4b4b765387f70e19790542cb567db8a9eb74a1127eda1
title: Accept or Reject a Clean Room Invitation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_accept_reject_invitation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_accept_reject_invitation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98c6654ab6f1238f5fe2b830a6b4f474eefaef38606153268d87d8690011bb0b
description: If you’re a provider, when you receive an invitation to a Data 360 clean room collaboration, you can accept or reject the request. If you accept, you can choose how to map your data for the collaboration.
products:
  - Data 360
release: "264"
---
# Accept or Reject a Clean Room Invitation

If you’re a provider, when you receive an invitation to a Data 360 clean room collaboration, you can accept or reject the request. If you accept, you can choose how to map your data for the collaboration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38169e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38169e67 ">To accept a clean room invitation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38169e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If you’re a provider using AWS clean rooms, see [Creating a membership and joining a collaboration](https://docs.aws.amazon.com/clean-rooms/latest/userguide/create-membership.html) and [Reviewing a SQL analysis template](https://docs.aws.amazon.com/clean-rooms/latest/userguide/review-analysis-template.html).

1. In Data Cloud, in your list of collaborations, click the arrow next to the invitation, and select **Accept Invitation** or **Reject Invitation**.
    
    If you reject an invitation, you can’t accept it later, but the consumer can send you another invitation to collaborate.
2. If you accept the invitation, select a data space for the collaboration.
3. Choose how to map your data, and click **Next**.
4. Select a mapped template or create the mappings.
    
    You can’t edit an existing template, so if you don’t have a mapping that fits the requirements, create one.
5. Click **Next**.
    - - If the invite is for a segment overlap use case, the collaboration’s name and description appear.
        - If the invite is for an activation use case, see [Configure an AWS Identity Provider for Clean Room Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_configure_aws_trust_relationship.htm&release=264.0.0&type=5 "For each clean room activation collaboration invitation, configure your AWS account so that Data 360 can securely write query results to your S3 bucket, then accept the invitation in Data 360.").
6. Click **Accept and Save**.

When you accept the invitation, Data 360 creates the `Clean_Room_Audit_Log` DMO. The DMO stores the details about the queries run on your data. Data 360 also creates a data share and a data share target with the metadata associated with the clean room.

#### See Also

- [_Salesforce Help_: Map Data for a Clean Room Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_map_data_for_a_usecase.htm&release=264.0.0&type=5 "Create a mapped template to save data mappings for a specific use case. Create a template before you create a clean room collaboration. You can also map data when you create a collaboration or accept a collaboration invitation.")