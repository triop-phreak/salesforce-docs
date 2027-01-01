---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcf2f6837b410a487fc3b974a4037bd0d4e9403dde27f85849e7315c735a37a1
title: Experience Cloud Site for Roster File Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_set_up_provider_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_provider_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42d671a6fb3b6e3cd8aa6325aaca6b8e6a34402a16b2f9726cfe34f0a8cb0f5a
description: Enhance operational efficiency and data accuracy by creating an Experience Cloud site for healthcare providers to submit roster files. Configure Flexcards and Omnistudio components to automate the submission process, helping providers to securely upload their files for immediate processing. After the file upload, a case is automatically created in the payer org. Providers can track the status of file submissions and view detailed case information, ensuring transparent and efficient collaboration.
products:
  - Health
release: "264"
---
# Experience Cloud Site for Roster File Management

Enhance operational efficiency and data accuracy by creating an Experience Cloud site for healthcare providers to submit roster files. Configure Flexcards and Omnistudio components to automate the submission process, helping providers to securely upload their files for immediate processing. After the file upload, a case is automatically created in the payer org. Providers can track the status of file submissions and view detailed case information, ensuring transparent and efficient collaboration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
              Health Cloud for Experience Cloud Sites, Health Cloud Provider Network Management, Customer
              Community or Customer Community Plus, and the Genie Data Platform Starter add-on
              licenses</p>
          </td>

        </tr>
      </tbody>
    </table>

Before you create an Experience cloud site, complete these prerequisites.

- Make sure that you have an admin role assigned to you under your company name. See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US).
- [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US) in your org.

- **[Configure Flexcards and Omniscripts](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_configure_flexcards.htm&release=264.0.0&type=5)**  
    Streamline the roster file submission process and reduce errors by configuring Flexcards and Omniscripts to include a roster file template and upload instructions on the Experience Cloud site.
- **[Create a User Profile for Experience Cloud Site Membership](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_create_customer_community_user.htm&release=264.0.0&type=5)**  
    Define user access by creating a community user profile. Provide proper site membership by assigning the profile to a person account and granting the required licenses and permissions.
- **[Build an Experience Cloud Site for Roster File Submission](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_build_an_experience_cloud_site_for_roster_file_submission.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site to enable providers to submit roster files, track cases, and access related records seamlessly.