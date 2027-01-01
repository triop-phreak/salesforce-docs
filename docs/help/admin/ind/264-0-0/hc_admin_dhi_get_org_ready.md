---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beecc9da1eafe346306432af1ce76cbda94b825b5b34bcd4f75c05adb94cf131
title: Get Your Org Ready to Use Digital Health insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_get_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_get_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe093308cccc78f5ac78ff56deb61a317ba4800758296fad7ea2c91f8bdf036
description: Before you get started with Digital Health Insurance, set up Digital Insurance, configure Group Benefits in Digital Insurance, and enable Digital Experiences.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Digital Health insurance

Before you get started with Digital Health Insurance, set up Digital Insurance, configure Group Benefits in Digital Insurance, and enable Digital Experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d172594e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172594e62 ">To set up your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172594e62 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure your org is provisioned with these add-on licenses
    - DigitalInsuranceProductAdminAddon
    - DigitalInsGroupBenefitsAddon
    - DigitalInsGroupEnrollmentAddon
    - DigitalInsGroupBenefitsPCAddon
    - DigitalInsGroupBenefitsCCAddon
    - DigitalInsProductAdminCCAddon
    - DigitalInsProductAdminPCAddon
    - DigitalInsuranceClaimManagementAddOn
    - DigitalInsurancePolicyAdminAddon
    - DigitalInsPolicyAdminCCAddon
    - DigitalInsPolicyAdminPCAddon
    - HealthCloudAddOn
    - HealthCloudForCmtyAddon
    - EinsteinGPTPlatformAddOn (10)
    - EinsteinGPTCopilotAddOn (10)
    - EinsteinGPTPromptBuilderAddOn (10)

- On the Company Information page under Setup, make sure your org is provisioned with these user licenses
    - Customer Community Plus
    - Partner
    - Partner Community
    - Partner Community Login

- As an admin, make sure you have these permission sets to set up Digital Health Insurance
    - Context Service Runtime
    - Digital Health Insurance
    - Digital Health Insurance AI Agent
    - Digital Insurance Group Census Quote Contract Management
    - Digital Insurance Group Enrollment
    - Digital Insurance Policy Administration
    - Digital Insurance Product Administration Runtime
    - Health Cloud Foundation
    - FSC Insurance
    - ProductAndPriceConfiguration API
    - Product Catalog Management Viewer
    - Product Configurator
    - Product Discovery User
    - Prompt Template User
    - Rate Management: Run Time User
    - Rule Engine Runtime
    - Salesforce Pricing Run Time User
    - The permission set you create for the internal user in [Create a Permission set](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets.htm&release=264.0.0&type=5 "Create one permission set for the internal user and one for the partner user. Each permission set uses a different license and the same system permissions.").