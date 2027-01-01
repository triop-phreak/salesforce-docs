---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19cce11a3379ab7ff064a6779a3d1d9d8a43c10c856398b49e7b69e65d447378
title: Install the Claims Data Model (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unmanaged_package_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unmanaged_package_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f674b66edbc65e15513e923330fd336bd553c7f68ffc4710033899f81e9dcf9
description: The Health Cloud claims functionality is delivered as an unmanaged package containing a set of external objects that you customize to fit your organization's specific requirements. Note that you cannot install this unmanaged package unless you are still using the Health Cloud managed package, which is no longer available for new Health Cloud customers since June 2024.
products:
  - Health
release: "264"
---
# Install the Claims Data Model (Managed Package Feature)

The Health Cloud claims functionality is delivered as an unmanaged package containing a set of external objects that you customize to fit your organization's specific requirements. Note that you cannot install this unmanaged package unless you are still using the Health Cloud managed package, which is no longer available for new Health Cloud customers since June 2024.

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

Before installing the Claims package, make sure your organization has a Salesforce Connect license and that you’ve installed and configured Health Cloud. You also need the Health Cloud Platform permission set license. Assign the Health Cloud Utilization Management permission set to access the Health Cloud Platform permission set license.

1. Paste the URL for the Claims package into your browser navigation bar. If you’re using Windows OS, press **Enter**. For Mac, press **Return**.
    
    The URL for this package is [http://industries.force.com/healthcloudextensionclaims](http://industries.force.com/healthcloudextensionclaims).
2. Select **Install for All Users** and then click **Install**.
    
    Installation may take a while. You can click **Done** now and check your email later for confirmation that installation was successful.
3. Verify installation of the unmanaged package.
    1. In Setup, use Quick Find to find **Installed Packages**.
        
        Look for Health Cloud Claims Extension.