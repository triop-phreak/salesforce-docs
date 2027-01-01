---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53c59a0dc0c9c16f36243ee224c35988ff1deb34f1befe222d230fa83f3ace66
title: Customize the Benefit Applicant Assessment Omniscript Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_customize_omniscript_template_for_benefit_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_customize_omniscript_template_for_benefit_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd5fea521c491b23d3c34f70a3365501ebcad000b4202a6b50c601afe3ce7f0f
description: The benefit applicant assessment Omniscript template is designed for a U.S.-based Low Income Home Energy Assistance Program (LIHEAP) application. Customize the template to work for your benefit program applications.
products:
  - Public Sector
release: "264"
---
# Customize the Benefit Applicant Assessment Omniscript Template

The benefit applicant assessment Omniscript template is designed for a U.S.-based Low Income Home Energy Assistance Program (LIHEAP) application. Customize the template to work for your benefit program applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91946e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91946e63 ">To create Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91946e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **BenefitManagement/BenefitApplicantAssessment**, and then select **Benefit Applicant Assessment (Version 1)**.
3. Click **New Version**.
4. Click **Edit**.
    1. Enter a name for this Omniscript version.
    2. If necessary, change the language.
    3. For Type and SubType, keep the default values, BenefitManagement and BenefitApplicantAssessment, respectively.
    4. Save your changes.
5. To include the latest assessment question versions in the Omniscript, click **Edit Form** and then click **OK**.
6. To add assessment questions to the Omniscript, click **Edit Form** and then click **Add Step**.
    1. To name the step, at the bottom of the Edit Form window, click **Untitled Step**, then click ![The Edit icon, which is a pencil](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/pencil_icon.png).
    2. To add a question to the step, start typing its name in the Search Assessment Questions field. To narrow the search, enter the name of an assessment Question Set and select a Category.
    3. Drag the assessment question onto the new step.
    4. Add more questions and reorder questions and steps as required.
    5. Click **OK**.
7. To change a referenced Omniscript, Omnistudio Data Mapper, Integration Procedure, or Expression Set, select it in the Omniscript canvas and edit its settings in the Properties panel.

#### See Also

- [Omniscript Designer Overview](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_designer_overview_8438.htm&type=5&language=en_US)