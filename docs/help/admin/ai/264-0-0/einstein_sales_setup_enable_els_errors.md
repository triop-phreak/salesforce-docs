---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f8f0d4d6f32197ba27fcc41248c5af94319483e0ee8dd810ed504394f9c72af
title: Troubleshoot Sales Cloud Einstein Setup Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_enable_els_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_els_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4248c5a53425dc38e86d411380cb1fbcbb2baa5d94d12214b995ee3a429c75dc
description: When setting up Sales Cloud Einstein features, several important steps occur behind the scenes. If one of the steps isn’t successful, one or more features can’t be enabled. There are several ways to troubleshoot setup issues.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Troubleshoot Sales Cloud Einstein Setup Errors

When setting up Sales Cloud Einstein features, several important steps occur behind the scenes. If one of the steps isn’t successful, one or more features can’t be enabled. There are several ways to troubleshoot setup issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

If you still have issues after following the troubleshooting steps, contact Salesforce Customer Support.

## Verify the Integration User Profile Details

Sales Cloud Einstein creates an integration user and assigns it an integration user profile. We updated the names of the integration user, profile, and connected app. If you purchased Sales Cloud Einstein before April 15, 2019, the old and updated names are listed in your org. When troubleshooting setup issues, refer only to the updated names and IP addresses.

  
| Integration User Name | Integration User Profile Name | Connected App |
| --- | --- | --- |
| Sales Insights Integration | Sales Insights Integration User | OIQ\_Integration |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1541e120">Supported IP Addresses</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1541e123">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported IP Addresses" class="slds-cell-wrap" style="vertical-align:top;" headers="d1541e120 ">
              <p>35.155.249.183</p>
              <p>35.160.107.125</p>
              <p>35.163.185.97</p>
              <p>35.163.211.82</p>
              <p>35.163.248.132</p>
              <p>35.164.15.153</p>
              <p>35.164.61.92</p>
              <p>35.165.218.130</p>
              <p>44.224.239.117</p>
              <p>44.224.5.68</p>
              <p>44.225.115.174</p>
              <p>44.225.191.69</p>
              <p style="margin-bottom:0;">100.21.158.232</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d1541e123 ">
              <p>44.225.239.10</p>
              <p>44.225.27.211</p>
              <p>44.226.10.160</p>
              <p>44.226.28.151</p>
              <p>44.226.81.25</p>
              <p>52.26.247.68</p>
              <p>52.40.129.165</p>
              <p>52.40.253.214</p>
              <p>54.148.110.202</p>
              <p>54.200.204.60</p>
              <p>54.214.184.254</p>
              <p>54.69.64.221</p>
              <p style="margin-bottom:0;">100.21.112.198</p>
            </td>

          </tr>
        </tbody>
      </table>

Confirm that the integration user profile:

- Is assigned to the integration user.
- Has read access to the relevant objects and fields. For example, for Einstein Lead Scoring to determine which fields are important to your lead conversion patterns, the integration profile needs access to all lead fields.
- Has a supported login IP addresses assigned. See table.
- Has access to the connected app. Here’s how to check access.
    - From Setup, enter Profiles in the Quick Find box, and then select **Profiles**.
    - Click the **Sales Insights Integration User** profile.
    - From the Connected App Access section, confirm that the profile has access to the OIQ\_Integration connected app.

## Verify the Connected App Details

Sales Cloud Einstein features use a connected app to create a secure connection between Salesforce data and our sales intelligence infrastructure.

- Confirm that the app is installed.
    - From Setup, enter Installed Packages in the Quick Find box.
    - Confirm that the Sales Insights package is listed under Installed Packages.
    - If you don’t see the package in the list, download it from the [Salesforce App Installation page](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t36000000adDU).
- Confirm that the connected app has the correct OAuth policy and user profile assigned.
    - From Setup, enter Connected Apps in the Quick Find box, and then click **Manage Connected Apps**.
    - Click the **OIQ\_Integration** app.
    - From the OAuth Policies section, confirm that the Permitted Users field is set to **Admin approved users are pre-authorized**.
    - From the Profiles related list, confirm that the Sales Insights Integration User profile is assigned.

#### See Also

- [Set Up Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup.htm&release=264.0.0&type=5 "Use the Sales Cloud Einstein Setup Assistant to get the targeted guidance you need for setting up the Sales Cloud Einstein features you want.")
- [Considerations for Setting Up Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_considerations.htm&release=264.0.0&type=5 "Before setting up Sales Cloud Einstein, consider these requirements, limitations, and nuances for each feature.")