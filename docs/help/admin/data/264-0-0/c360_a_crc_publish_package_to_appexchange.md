---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc4881ccf3b83ff5d9fb47ad488d3e3be05452b0b1a7d475a3fae51660618643
title: Publish a Clean Room Package to AppExchange
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_publish_package_to_appexchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_publish_package_to_appexchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7d5af98deac73be13ce8eff4136cdf6f6a68afc5cac8c05f5690699ac28d793
description: After creating a clean room package in Data Cloud Setup, use data kits to package it. Then use the package manager to create a managed package and publish it on AppExchange. You can only publish managed packages on AppExchange.
products:
  - Data 360
release: "264"
---
# Publish a Clean Room Package to AppExchange

After creating a clean room package in Data Cloud Setup, use data kits to package it. Then use the package manager to create a managed package and publish it on AppExchange. You can only publish managed packages on AppExchange.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d160529e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160529e58 ">To publish a clean room package to AppExchange:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160529e58 ">AppExchange partner</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You must be an AppExchange partner to publish a package to AppExchange.

1. [Create a data kit.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&release=264.0.0&type=5 "Streamline package creation and the installation experience for Data 360 objects by wrapping together the metadata and relationships into a standard data kit. Use a Developer Edition org that supports managed packages to create and publish a standard data kit. Use a DevOps data kit to migrate metadata across orgs.")
2. After saving the data kit, under Clean Room Providers, select the provider name.
3. Verify that the publishing sequence of the data kit is visible and synced.
4. [Publish the data kit.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&release=264.0.0&type=5 "Streamline package creation and the installation experience for Data 360 objects by wrapping together the metadata and relationships into a standard data kit. Use a Developer Edition org that supports managed packages to create and publish a standard data kit. Use a DevOps data kit to migrate metadata across orgs.")
5. [Add the data kit to Package Manager](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&release=264.0.0&type=5 "After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Select Managed when you create the package.

See the [AppExchange ISV Onboarding Guide](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/partners/readiness/appexchange_isv_onboarding_guide.pdf) for the requirements and steps to become a Salesforce Partner.

See the [The AppExchange Partner Console Guide](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/partners/readiness/the_appexchange_partner_console_guide.pdf) to use the Salesforce Partner Console.

**Next steps:**

- If you’re using Data 360 as the clean room platform, map your data as required in the collaboration template and save it as a mapped template. When a consumer deploys your package and sends an invitation, use the mapped template for the collaboration.
- If you’re using AWS Clean Rooms, publishing the package is your last action in Data 360. You accept the collaboration invitation and manage the rest of the collaboration in AWS Clean Rooms. See [Collaborating with an AWS Clean Rooms Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_with_aws_provider.htm&release=264.0.0&type=5 "As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.").

#### See Also

- [_AWS Documentation_: Creating a Membership and Joining a Collaboration](https://docs.aws.amazon.com/clean-rooms/latest/userguide/create-membership.html)