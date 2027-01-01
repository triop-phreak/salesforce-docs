---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 687b1f39647293a3f97377c56e64c5710efdb63a2f0a8010997ed6998463b0a3
title: Set Up Experience Cloud Sharing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecd12e69d0223e6a09bef46c89946f4ac1585d032245aba46e8560ac3d7ba9e6
description: Show digital lending assets, such as products, categories, and disclosures, to Experience Cloud users.
products:
  - Financial Services
release: "264"
---
# Set Up Experience Cloud Sharing for Digital Origination for Lending

Show digital lending assets, such as products, categories, and disclosures, to Experience Cloud users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183754e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183754e69 ">
              <p>OmniStudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

Update the sharing rules for the objects. Use the table as a guide, and update sharing settings that meet the needs of your business.

Complete the steps in [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US) to update sharing rules.

  
| Label | InternalSharingModel | ExternalSharingModel |
| --- | --- | --- |
| Attribute Category | Read | Read |
| Attribute Category Attribute | Read | Read |
| Attribute Definition | Read | Read |
| Attribute Picklist | Read | Read |
| Authorization Form | Read | Read |
| Authorization Form Consent | Read | Read |
| Authorization Form Data Use | Read | Read |
| Catalog | Read | Read |
| Data Use Purpose | Read | Read |
| Index Rate | Read | Read |
| Omni Data Transformation | Read | Read |
| Omni DataPack | Read | Read |
| Omni Process | Read | Read |
| Omni Process Transient | Read | Read |
| Omni UI Card | Read | Read |
| Product | Read | Read |
| Product Attribute Definition | Read | Read |
| Product Classification | Read | Read |
| Product Classification Attribute | Read | Read |
| Product Component Group | Read | Read |
| Product Component Group Override | Read | Read |
| Product Disqualification | Read | Read |
| Product Fee | Read | Read |
| Product List Rate | Read | Read |
| Product Qualification | Read | Read |
| Product Related Component Override | Read | Read |

#### See Also

- [_Salesforce Help_: Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)
- [_Salesforce Help_: Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US)