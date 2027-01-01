---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d68c2f59a84baf153125ce48b8e4f905e0b82d733526de42c46697cdf811ac0f
title: Add License and Permit Components to Site Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_add_lwc_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_add_lwc_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f65e156b1e87c2f328070836c8880bcd03c25dbfed68b799cb72afc019526bbe
description: Give constituents the ability to apply for licenses and permits, renew licenses and permits, file complaints, and more by adding dedicated Lightning components to your Experience Cloud site.
products:
  - Public Sector
release: "264"
---
# Add License and Permit Components to Site Pages

Give constituents the ability to apply for licenses and permits, renew licenses and permits, file complaints, and more by adding dedicated Lightning components to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104828e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104828e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104828e63 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND an experience admin,
                publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Add components from the Public Sector process library to the pages in the Licenses And Permits Experience Cloud site template.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your licenses and permits site.
3. To add the Assess Your License or Permit Needs Lightning web component:
    1. From the Pages menu, select **Assess your License or Permit Needs**.
    2. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) and, from the Custom Components section, drag **LWC LicensingAndPermitting/Prescreening** to the page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note If the licensing and permitting components don't show in the Components panel, adjust your security level. See [Select a Security Level in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5&language=en_US).
4. To add the Business Authorization Lightning web component:
    1. From the Pages menu, select **Apply for a License or a Permit**.
    2. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) and, from the Custom Components section, drag **LWC LicensingAndPermitting/BusinessLicenseApplication** to the page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note If the generated PDF doesn't open on the confirmation step, the URL may be missing the site name. Add the site name to the URL to open the PDF.
5. To add the Individual Authorization Lightning web component:
    1. From the Pages menu, select **Renew a License or a Permit**.
    2. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) and, from the Custom Components section, drag **LWC LicensingAndPermitting/NewDoctorsLicense** to the page.
6. To add the Search for License or Permit Holder Lightning web component:
    1. From the Pages menu, select **Search for License or Permit Holder**.
    2. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) and, from the Custom Components section, drag **LWC LicensingAndPermitting/LicenseSearch** to the page.
7. To add the File a Complaint Lightning web component:
    1. From the Pages menu, select **File a Complaint**.
    2. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) and, from the Custom Components section, drag **LWC LicensingAndPermitting/PublicComplaint** to the page.