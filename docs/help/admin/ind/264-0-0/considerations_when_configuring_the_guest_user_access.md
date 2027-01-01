---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c228e8499b27bfcc4915bc0e0850be698c340840f4924657dc7a00eef9cc5c51
title: Considerations for Configuring Guest User Access to Discovery Framework Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/considerations_when_configuring_the_guest_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.considerations_when_configuring_the_guest_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7637e93423a2d6c6713fcb1af71abe37555cd97c56bf8d3a15e0a98fec0138
description: When configuring Experience Cloud site guest user access to Discovery Framework–based Omniscripts, keep these considerations in mind.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Configuring Guest User Access to Discovery Framework Omniscripts

When configuring Experience Cloud site guest user access to Discovery Framework–based Omniscripts, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

## General Considerations

You can add only active Omniscripts to Experience Cloud sites.

## System Permissions

- Review all system permissions, and then deselect the permissions that aren’t necessary for your use case.
- When configuring the guest user profile, make sure to select the **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform user permission** checkbox.
- When submitting responses, users should have the necessary permissions to create both Assessment and Assessment Question Responses.

## Visualforce Page and Apex

- Review all Visualforce and Apex pages that guest users can access.
- Remove pages that you don’t want guest users to access. Ensure guest users have access to theomnistudio.OmniScriptInstancePage and omnistudio.ContractVersionDocumentPdf (if you’re using Document Generation capabilities) Visualforce pages.
- Ensure guest users have access to omnistudio.BusinessProcessDisplayController, omnistudio.FlexRuntime, and omnistudio.NewportUtilities Apex pages.

## Security and Privacy

Sharing data with Experience Cloud site guest users should be a careful and considerate process. Salesforce defaults are the most restrictive they can be for guest users, and it’s up to you to decide to share data with guests or not. To secure your site for guest users, consider all the use cases and implications and implement security controls that you think are appropriate for the sensitivity of your data. See [Give Secure Access to Unauthenticated Users with the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.networks_public_access.htm&type=5&language=en_US).