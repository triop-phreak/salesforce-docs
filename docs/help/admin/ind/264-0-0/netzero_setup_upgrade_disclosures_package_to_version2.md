---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a302c0df8f56b1ae73cdf81b10c19266cecb13b3c3b33229be9b6d0aae7b32a7
title: Upgrade the Net Zero Cloud Disclosure Managed Package to New Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_upgrade_disclosures_package_to_version2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_upgrade_disclosures_package_to_version2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43987b1d810bc884f62591a7f1a820abba2ec2ffa890b35989d4969e95a33ef
description: To generate reports by using the latest Disclosure and Compliance Hub template, upgrade your Net Zero Cloud GRI, or CDP disclosure managed packages from an old version to a new supported version. These packages are available only in English.
products:
  - Net Zero
release: "264"
---
# Upgrade the Net Zero Cloud Disclosure Managed Package to New Version

To generate reports by using the latest Disclosure and Compliance Hub template, upgrade your Net Zero Cloud GRI, or CDP disclosure managed packages from an old version to a new supported version. These packages are available only in English.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d1849e78">user Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="user Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">To set up Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="user Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">To update packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">Download AppExchange Packages</td>

          </tr>
          <tr class="">
            <td data-label="user Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">To enable Omnistudio Runtime Settings and Omnistudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1849e78 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

## Upgrade the Package to a New Version

1. Log in to the Salesforce org where you want to upgrade the package.
2. Deactivate and delete the Omniscripts.
    1. From the App Launcher, find and select **Omnistudio Designer**.
    2. If these Omniscripts are active, deactivate them and delete them.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d1849e169">Package</th>
                    <th class="slds-cell-wrap" scope="col" id="d1849e172">Omniscripts</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Package" headers="d1849e169">GRI</td>
                    <td class="slds-cell-wrap" data-label="Omniscripts" headers="d1849e172">
                      <p>NZCGRI2023(Version 1)</p>
                      <p>All Omniscripts with names starting with GRI</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="Package" headers="d1849e169">CDP</td>
                    <td class="slds-cell-wrap" data-label="Omniscripts" headers="d1849e172">
                      <p>CDP2023(Version 1)</p>
                      <p>All Omniscripts with names starting with C{NUMBER}, for example, C1
                        (Version 1)</p>
                    </td>
                  </tr>
                </tbody></table>
3. Delete the Omnistudio Data Mappers.
    1. From the App Launcher, find and select **Omnistudio Data Mappers**.
    2. If these Data Mappers are active, delete them.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d1849e238">Package</th>
                    <th class="slds-cell-wrap" scope="col" id="d1849e241">Data Mappers</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Package" headers="d1849e238">GRI</td>
                    <td class="slds-cell-wrap" data-label="Data Mappers" headers="d1849e241">
                      <p>GetAssessments_1</p>
                      <p>TransformAssessments_1</p>
                      <p>All Data Mappers with names starting with GRI</p>
                    </td>
                  </tr>
                </tbody></table>
4. Delete the assessment question responses.
    1. In Settings, click **Developer Console**.
    2. From the Debug menu, select **Open Execute Anonymous Window**.
    3. Enter this command, and click **Execute**.
        
        ```
        delete[select id from AssessmentQuestionResponse where AssessmentId = ‘{Disclosure Assessment Id}’];
        ```
5. Log out of Net Zero Cloud.
6. To download a Net Zero Cloud disclosure package, go to these pages:
    - [Net Zero Cloud Disclosures for GRI Standards](https://sf-industries.my.salesforce-sites.com/nzcgridisclosure)
    - [Net Zero Cloud Disclosures for CDP](https://sf-industries.my.salesforce-sites.com/nzccdpdisclosure)
7. Log in to the Salesforce org where you want to upgrade the package.
8. Click **Install for All Users**, and then click **Upgrade**.
9. [Install the Net Zero Cloud disclosures managed packages](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_install_disclosures_managed_packages.htm&release=264.0.0&type=5 "Net Zero Cloud offers disclosure packages you can install to create disclosures. These packages provide specific versions of prebuilt disclosure report templates for CDP, Global Reporting Initiative (GRI), and Sustainability Accounting Standards Board (SASB).").

#### See Also

- [Find Object Management Settings in Lightning Experience](https://help.salesforce.com/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&type=5&language=en_US)
- [Create GRI Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_gri_standards_report.htm&language=en_US)
- [Create CDP Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_cdp_report.htm&language=en_US)