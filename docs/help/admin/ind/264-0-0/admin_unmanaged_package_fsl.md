---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ffa0913748379139f968882ed0ff4664246b1bf4da890db75d676a2880194ac
title: Install the Health Cloud Package Extension for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unmanaged_package_fsl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unmanaged_package_fsl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9fb3be70ee27233ad834e0976b890d964de2a1be732c07298503b176dcc4f6
description: This optional extension package delivers the process that helps care team members access Health Cloud data on mobile devices using Field Service.
products:
  - Health
release: "264"
---
# Install the Health Cloud Package Extension for Field Service

This optional extension package delivers the process that helps care team members access Health Cloud data on mobile devices using Field Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Verify that Field Service is up and running in your org.
2. Paste this URL for the package into your browser navigation bar: [http://industries.force.com/healthcloudextensionfieldservice](http://industries.force.com/healthcloudextensionfieldservice) and press **Enter**.
3. Enter your Salesforce password and click **Install**.
    
    Installation may take a while. You can click **Done** now and check your email later for confirmation that installation was successful.
4. To verify installation of the unmanaged package, use Quick Find to find **Installed Packages** and look for Field Service Flows for Health Cloud.

The package installs a set of flows, which you can inspect under **Setup** | **Process Automation** | **Flows**.