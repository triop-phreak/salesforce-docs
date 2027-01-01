---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 716cb56f546073cffb0e1264a3a288febd9f70083debfe888145336f23190f57
title: Update Record Type Settings for Advertising Sales Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_profile_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_profile_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b2f25b2208775b5f23e71f80a3e23b3120ec0580dc3396008112f9fe64bc9e
description: Update the profile settings for your System Administrator profile to display specific standard record types for Opportunities.
products:
  - Media
release: "264"
---
# Update Record Type Settings for Advertising Sales Management Winter '24

Update the profile settings for your System Administrator profile to display specific standard record types for Opportunities.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Click **Settings** and then go to **Setup**.
2. In Quick Find, search for and select **Profiles**.
3. Click the **System Administrator** profile.
4. To set the specified record types for the following objects, click Edit associated with the object, and add the record types to the Selected Record Types column.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13603e97">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13603e100">Record Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e97 ">Accounts</td>

                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e100 ">
                  <p>Under Default Record Type, leave the default value as Advertiser.</p>
                  <ul>
                    <li>
                      <p>Advertiser</p>
                    </li>
                    <li>
                      <p>Agency</p>
                    </li>
                    <li>
                      <p>Brand</p>
                    </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e97 ">Opportunities</td>

                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e100 ">Media Campaign</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e97 ">Quotes</td>

                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13603e100 ">
                  <ul>
                    <li>
                      <p>Media Plan</p>
                    </li>

                    <li>
                      <p>Media Plan Template</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>