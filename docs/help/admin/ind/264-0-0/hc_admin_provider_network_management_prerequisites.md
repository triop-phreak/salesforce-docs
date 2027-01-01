---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc49acd7cc5d931cc6fd4c9910dda9875be0b9363bddbb23e5bf82b9514e5038
title: Verify Prerequisites for Setting up Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0e6a1457f58c0d02968fa3251efbd3c91947949f1f5445a050388ae18298cfe
description: To use Provider Network Management, complete these prerequisites.
products:
  - Health
release: "264"
---
# Verify Prerequisites for Setting up Provider Network Management

To use Provider Network Management, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

- Enable Person Accounts
- [Install Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&language=en_US)
- Configure State and Country/Territory Picklists
- Set up Google Maps integration (Optional)
- Set up data in these objects:
    - Healthcare Payer Network to represent payer networks
    - Care Specialty to represent provider specialties
    - Person Account to represent provider employers

#### See Also

- [_Salesforce Help_: Configure State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?language=en_US&id=sf.admin_state_country_picklists_configure.htm)
- [_Salesforce Help_: Using Google Maps Autocomplete with OmniScript](https://help.salesforce.com/s/articleView?id=xcloud.os_using_google_maps_autocomplete_with_omniscript.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_planning.htm&release=264.0.0&type=5 "Before you set up specific features in Health Cloud, perform basic setup tasks such as enabling person accounts and installing Omnistudio.")