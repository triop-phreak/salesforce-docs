---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d483da94e2dd667a215dc327471725021c8d4266e27e3c4ab2403df08d6cc4b
title: Experience Cloud Site for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_site_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_site_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec1fddc0b5c0f6542e0b5fcb2c2c384f1df717ceaeb816b097fd89de616c7a71
description: Build and set up an Experience site to enable your site users to handle authorization requests.
products:
  - Health
release: "264"
---
# Experience Cloud Site for Utilization Management

Build and set up an Experience site to enable your site users to handle authorization requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
              Health Cloud for Experience Cloud Sites</p>
          </td>

        </tr>
      </tbody>
    </table>

**Prerequisites**:

- Enable Digital Experiences
- Select **Allow using standard external profiles for self-registration, user creation, and login** under Digital Experience Settings
- Use Sharing Settings to create a sharing rule for Account, Code Set, Member Plan, Healthcare Provider, and Healthcare Facility Network objects so that your site users can access records created by other users.
- Ensure you have these org-wide licenses and permissions:
    - Customer Community for Health Cloud
    - Customer Community Plus for Health Cloud
    - External Apps for Health Cloud
    - Health Cloud For Community permission set license
    - OmniStudio Runtime for Communities permission set license

1. **[Build an Experience Cloud Site for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_experience_site.htm&release=264.0.0&type=5)**  
    Set up an Experience Cloud site to enable your site users to create and submit authorization requests using configurable Omnistudio processes.
2. **[Give Users Access to Your Experience Cloud Site for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_site_users.htm&release=264.0.0&type=5)**  
    Assign permissions to your site users so they can create and submit authorization requests.

#### See Also

- [_Salesforce Help_: Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)