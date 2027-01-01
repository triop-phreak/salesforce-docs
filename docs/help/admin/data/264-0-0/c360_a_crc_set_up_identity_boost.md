---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 243bd68d69bfd37e2f6b83b844574e3e1707be058dbc463bff83adbc9b6a5ff9
title: Set Up Clean Room Identity Boost
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_set_up_identity_boost.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_set_up_identity_boost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bbff7934cfb37a447ec70f45c81232e08e167a355f4d73ff7ed7e4ad3525c27
description: Setting up and using a clean room identity boost involves steps for both the provider and the consumer. The provider creates a package and sets up their Snowflake environment. The consumer installs the package, creates a collaboration, and maps their data. After the provider accepts the invitation and runs the enrichment job, Data 360 automatically refreshes the enriched data in the consumer's org.
products:
  - Data 360
release: "264"
---
# Set Up Clean Room Identity Boost

Setting up and using a clean room identity boost involves steps for both the provider and the consumer. The provider creates a package and sets up their Snowflake environment. The consumer installs the package, creates a collaboration, and maps their data. After the provider accepts the invitation and runs the enrichment job, Data 360 automatically refreshes the enriched data in the consumer's org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creating AppExchange clean room packages: <strong>Developer</strong> Edition (packaging org only)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Installing packages, creating collaborations, and accepting invitations: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d195296e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195296e76 ">To set up a clean room identity boost:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195296e76 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Identity boost shares personally identifiable information (PII) in unhashed form with the identity provider. Before mapping your data, make sure that you have all required consumer consents and that you comply with applicable data usage agreements and privacy regulations. Data processing can occur outside your Salesforce region.

1. Provider: Create a clean room package that includes the identity boost use case, and publish it to AppExchange.
    
    Creating an identity boost package requires a Developer Edition packaging org. Install the package, create the collaboration, and accept the invitation in an Enterprise Edition home org. See [Create a Clean Room Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_clean_room_package.htm&release=264.0.0&type=5 "Create a clean room package containing the collaboration templates for consumers to start collaborations with your company. Post it to the Data 360 Collaboration Network (DCN) so consumers can download it.").
2. Consumer: In an Enterprise Edition home org, install the package from AppExchange.
    
    If the provider is a trusted partner, the consumer can allowlist the provider to access supported use cases without deploying a package. See [Deploy a Clean Room from an AppExchange Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_deploy_cr_from_appexchange.htm&release=264.0.0&type=5 "To initiate a collaboration with a provider, install a clean room package from AppExchange and deploy it in Data 360 .") or [Allowlist a Clean Room Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_allowlist_clean_room_provider.htm&release=264.0.0&type=5 "To collaborate directly with a trusted peer, add them to your Data 360 org allowlist. In a peer-to-peer clean room collaboration, you don't need a clean room package to create a clean room collaboration with them.").
3. Consumer and provider: Create mapped templates so that each party maps data to the required collaboration fields.
    
    The consumer maps Data 360 DMO fields to the provider's required attributes. Review the data-sharing disclaimer carefully before proceeding because this use case shares PII with the provider in unhashed form. See [Map Data for a Clean Room Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_map_data_for_a_usecase.htm&release=264.0.0&type=5 "Create a mapped template to save data mappings for a specific use case. Create a template before you create a clean room collaboration. You can also map data when you create a collaboration or accept a collaboration invitation.").
4. Consumer: Create a collaboration using the identity boost use case and send an invitation to the provider.
    
    See [Create a Clean Room Collaboration and Invite a Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_collaboration.htm&release=264.0.0&type=5 "To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.").
5. Provider: In an Enterprise Edition home org, in the Invitation Acceptance wizard, set up the Snowflake environment and establish the trust relationship with Snowflake.
    
    See [Accept or Reject a Clean Room Invitation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_accept_reject_invitation.htm&release=264.0.0&type=5 "If you’re a provider, when you receive an invitation to a Data 360 clean room collaboration, you can accept or reject the request. If you accept, you can choose how to map your data for the collaboration.").
    
    After the provider accepts, Data 360 creates a clean room-aware Snowflake data share target and shares the consumer's mapped DMO data to the provider's Snowflake environment.
6. Provider: Run the enrichment job on the shared consumer data, then write enriched output tables to the consumer's Snowflake schema.
    
    Data 360 automatically refreshes the enriched data in the consumer org. Data 360 reads enriched output tables from the provider's Snowflake schema through a (Bring Your Own Lake) BYOL connection, creates Data Lake Objects (DLOs) and enriched DMOs in the consumer org, and sets the collaboration status to Active.
7. Consumer: After refresh completes, use the enriched DMOs in the Data 360 org for activation use cases.