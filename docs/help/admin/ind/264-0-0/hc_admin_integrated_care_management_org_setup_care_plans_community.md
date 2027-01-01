---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b99d39e4c61949859ece2a86c1b5b7152147caa322730fd37603f407d116dbb2
title: Get Your Org Ready for Care Plans Access on Experience Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_org_setup_care_plans_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_org_setup_care_plans_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97fddc71f0d03893bbaa43edbc3334e104260a96eaf911e68e665e90f9574077
description: Check that your org has the required licenses, enable Digital Experiences, and provide your users access to the relevant objects.
products:
  - Health
release: "264"
---
# Get Your Org Ready for Care Plans Access on Experience Sites

Check that your org has the required licenses, enable Digital Experiences, and provide your users access to the relevant objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201935e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201935e66 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201935e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Ensure you have the Customer Community Plus for Health Cloud or External Apps for Health Cloud licenses.
    
    To create care plans in Experience sites, you need the Customer Community Plus license.
2. Enable Digital Experiences in Setup.
3. Provide Read access to the Assessment, Assessment Question, Assessment Question Response, Assessment Question Version, and External Assessment Definition objects for the cloned Customer Community Plus or External Apps profile.

#### See Also

- [_Salesforce Help:_Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US)
- [_Salesforce Help:_Build and Customize Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build.htm&type=5&language=en_US)
- [_Salesforce Help:_Experience Cloud Setup Checklist for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_community_tips.htm&type=5&language=en_US)