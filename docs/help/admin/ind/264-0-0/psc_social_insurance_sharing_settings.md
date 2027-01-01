---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7e774b7042ab43dab54e6aca20640a7b49a69f9e8d566e3c3ef0a88dd70d163
title: Configure Sharing Settings for Social Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_social_insurance_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_social_insurance_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b294b8d221bf80eb1d6417432c5d7ec4e7bdf8adbf02b3d92678db931ce8956
description: To determine the level of access that users have to each others’ data, review and edit the org-wide default sharing settings for the social insurance objects in Public Sector Solutions.
products:
  - Public Sector
release: "264"
---
# Configure Sharing Settings for Social Insurance

To determine the level of access that users have to each others’ data, review and edit the org-wide default sharing settings for the social insurance objects in Public Sector Solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43687e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43687e63 ">To edit org-wide default sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43687e63 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
2. Click **Edit**.
3. Set organization-wide defaults based on your needs, using the table as a guide.
    
      
    | Object | Default Internal Access | Default External Access |
    | --- | --- | --- |
    | Account and Contact | Public Read Only | Public Read Only |
    | Contact | Controlled by Parent | Controlled by Parent |
    | Assessment | Public Read Only | Public Read Only |
    | Assessment Envelope | Public Read Only | Public Read Only |
    | Assessment Indicator Definition | Public Read, Write | Public Read Only |
    | Assessment Indicator Value | Public Read, Write | Public Read Only |
    | Assessment Question | Public Read Only | Public Read Only |
    | Assessment Question Assignment | Public Read Only | Public Read Only |
    | Assessment Question Response | Public Read Only | Public Read Only |
    | Assessment Question Set | Public Read Only | Public Read Only |
    | Assessment Task | Public Read, Write | Public Read Only |
    | Assessment Task Definition | Public Read, Write | Public Read Only |
    | Claim | Public Read Only | Public Read Only |
    | Code Set | Public Read Only | Public Read Only |
    | Code Set Bundle | Public Read Only | Private |
    | Healthcare Provider | Public Read Only | Public Read Only |
    | Preliminary Application Reference | Public Read Only | Public Read Only |
    | Individual Application | Public Read, Write | Public Read Only |
    | Omni Assessment Task | Public Read, Write | Public Read Only |
    | Omni DataPack | Private | Private |
    | Omni Data Transformation | Public Read Only | Public Read Only |
    | Omni Electronic Signature Template | Public Read Only | Public Read Only |
    | Omni Process | Public Read Only | Public Read Only |
    | Omni Process Assessment Question Version | Public Read, Write | Public Read Only |
    | Omni Process Transient Data | Public Read Only | Public Read Only |
    | Omniscript Saved Session | Public Read Only | Public Read Only |
    | Omni UI Card | Public Read Only | Public Read Only |
4. Save your changes.