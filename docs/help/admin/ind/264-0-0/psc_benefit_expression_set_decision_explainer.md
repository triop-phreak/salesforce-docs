---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb8fee77f72dd107ec6e409af3c94dd4cab74078795508edf635a63e8e066666
title: Automate Eligibility Determinations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_expression_set_decision_explainer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_expression_set_decision_explainer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48dab8153c2f062685432c97f305c7f41cb0b2d3b94d24a736ee3d9bfc204482
description: Use Business Rules Engine to determine benefit eligibility and the benefit amounts for qualified applicants. First, create a decision matrix that defines the income threshold based on the income and household size. Then build an expression set that uses the matrix to find benefit eligibility and calculate eligible benefit amounts. Use Decision Explainer to share the reasoning behind application decisions, eligibility determinations, and benefit amount calculations with constituents.
products:
  - Public Sector
release: "264"
---
# Automate Eligibility Determinations

Use Business Rules Engine to determine benefit eligibility and the benefit amounts for qualified applicants. First, create a decision matrix that defines the income threshold based on the income and household size. Then build an expression set that uses the matrix to find benefit eligibility and calculate eligible benefit amounts. Use Decision Explainer to share the reasoning behind application decisions, eligibility determinations, and benefit amount calculations with constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38386e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e67 ">To create decision matrices and expression sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e67 ">Rule Engine Designer</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e67 ">To create and edit Decision Explainer entities:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e67 ">Decision Explainer Service Access</td>

            </tr>
          </tbody>
        </table>

## Create a Decision Matrix to Calculate the Benefit Amount

Create a decision matrix that defines the income threshold based on the income and household size to calculate the benefit amount that applicants are eligible to receive.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**, and then select **Decision Matrix**.
3. Click **Next**.
4. Specify these details.
    1. For Name, enter CalculateBenefitAmount\_NetIncomePointsTable.
        
        Use this name for the decision matrix, because it’s referenced in the benefit application Omniscript.
    2. For Type, select **Standard**.
5. Save your work.
6. On the record page of the decision matrix, on the Related tab, click version 1 of the matrix.
7. To define your input and output data, add columns to the matrix.
    
    1. Click **Add Column**. For Column Header, enter HouseholdSize, for Header Type select **Input**, and for Data Type select **Number**.
    2. Click **Add Column**. For Column Header, enter ThreePointsLimit, for Header Type select **Output**, and for Data Type select **Currency**.
    3. Click **Add Column**. For Column Header, enter TwoPointsLimit, for Header Type select **Output**, and for Data Type select **Currency**.
    4. Click **Done**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Use these column headers, which are referenced in the benefit amount expression set. You can change the values if necessary.
8. Add these rows for input and output data values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38386e293">Input Data</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d38386e296">Output Data</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">HouseholdSize (Number)</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">ThreePointsLimit (Currency)</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">TwoPointsLimit (Currency)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">1</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$1074</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$1610</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">2</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$1452</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$2178</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">3</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$1830</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$2745</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">4</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$2209</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$3313</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">5</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$2587</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$3880</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">6</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$2965</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$4448</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">7</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$3344</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$5016</td>

                  </tr>
                  <tr class="">
                    <td data-label="Input Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e293 ">8</td>

                    <td data-label="Output Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$3722</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38386e296 ">$5583</td>

                  </tr>
                </tbody>
              </table>
9. Activate the decision matrix.

## Build the Benefit Amount Expression Set

Create the benefit amount expression set from an expression set template.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select **PSSExpCloud\_CalculateBenefitAmount** and then click **Save As**.
3. In the expression set builder, set the properties for the expression set version.
    1. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_properties_gear_icon.png), and then enter a start date time and an end date time for the expression set version.
    2. Enter a rank number.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note When more than one enabled version matches an expression set call and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have the rank values 1 and 2, the version with rank 2 is chosen.
4. Save and activate the expression set.

## Set Up Decision Explainer for Eligible Benefit Amount

Configure Decision Explainer to share the reasoning behind benefit application decisions, such as eligibility determination and benefit calculation, with constituents.

1. Create explainability message templates for the PSSExpCloud\_CalculateBenefitAmount expression set. For more information, see [Create Explainability Message Templates](https://help.salesforce.com/s/articleView?id=ind.create_explainability_message_templates.htm&type=5&language=en_US).
2. To show explanations to constituents, modify the expression set version configuration. For more information, see [Show Rule Explanations to External Users](https://help.salesforce.com/s/articleView?id=ind.use_decision_explainer_in_expression_sets.htm&type=5&language=en_US).
3. Create an application subtype definition. For more information, see [Create Application Subtype Definitions](https://help.salesforce.com/s/articleView?id=ind.create_application_subtype_definitions.htm&type=5&language=en_US).
4. Create a business process type definition. For more information, see [Create Business Process Type Definitions](https://help.salesforce.com/s/articleView?id=ind.create_business_process_type_definitions.htm&type=5&language=en_US).
    
    Next, define the metadata for the Decision Explainer business rule by creating an explainability action definition
5. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Action Definition**.
6. Click **New Explainability Action Definition**.
7. For Label, enter BenefitApplicationLogs, and then press Tab to autofill the developer name.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Use BenefitApplicationLogs for both the label and the developer name.
8. For Business Process Type, click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png), and then select the business process type definition for this explainability action definition.
9. For Application Type, select **Public Sector**.
10. For Action Log Schema Type, select **Expression Set**.
11. If necessary, enter a description.
12. For Application Subtype, click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png), and then select the application subtype definition for the explainability action definition.
13. Save your changes.
    
    Next, define and store a version of the explainability action that your Decision Explainer business rule uses.
14. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Action Version**.
15. Click **New Explainability Action Version**.
16. For Label, enter a name.
17. Activate the explainability action version.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note You can’t edit or delete active explainability action version records.
18. For Explainability Action Definition, click ![images/seach\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png), and then select **BenefitApplicationLogs**.
19. If necessary, enter a description.
20. Save your changes.

## Build the Member Eligibility Expression Set

Use an expression set template to create the expression set that determines the benefit eligibility of a household member. To be eligible for benefits, the household member must be a US citizen.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select **PSSExpCloud\_MemberBenefitEligibility**, and then click **Save As**.
3. In the expression set builder, set the properties for the expression set version.
    1. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_properties_gear_icon.png), and then enter a start date time and an end date time for the expression set version.
    2. Enter a rank number.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note When more than one enabled version matches an expression set call and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have the rank values 1 and 2, the version with rank 2 is chosen.
4. Save and activate the expression set.