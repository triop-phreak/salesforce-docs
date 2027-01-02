---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cba2e6f5b7e626ab8ec34ce770e40d8775d8cb7aa6c742f4fa2db02385d7dcc
title: How to Create a Calculated Member
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/calculations_calculatedfields_calculatedmember.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/calculations_calculatedfields_calculatedmember.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd2d9d7a3a8998477682d16c7440ec75121a87c7074b3bc25768dec656e0ed9f
description: Create calculated members in multidimensional data sources using MDX formulas.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Skip to main content](#main-content)

# How to Create a Calculated Member

If you are using a multidimensional data source, you can create calculated members using MDX formulas instead of Tableau formulas. A calculated member can be either a calculated measure, which is a new field in the data source just like a calculated field, or a calculated dimension member, which is a new member within an existing hierarchy. For example, if a dimension Product has three members (Soft drinks, Coffee and Crackers) you can define a new calculated member Beverages that sums the Soda and Coffee members. When you then place the Products dimension on the Rows shelf it displays four rows: Soft Drinks, Coffee, Crackers and Beverages.

**Note**: In Tableau, multidimensional data sources are supported only in Windows.

## Defining Calculated Members

You can define a calculated dimension member by selecting Calculated Members from the Data pane menu. In the Calculated Members dialog box that opens, you can create, delete and edit calculated members.

![Dimensions dropdown menu with Calculated Members selected.](/tableau/current/en-gb/pro/desktop/en-gb/Img/calc_field10.png)

To create a new calculated member do the following:

1. Click New to add a new row to the list of calculated members at the top of the dialog box.
    
    ![Calculated Members dialog with the New button highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/calc_member2.png)
2. Type a Name for the new calculated member in the Member Definition area of the dialog box.
    
    ![Calculation Member Definition dialog with name set to South and hierarchy set to Market Segment.](/tableau/current/en-gb/pro/desktop/en-gb/Img/calc_member3.png)
3. Specify the Parent member for the new calculated member. All Member is selected by default. However, you can choose Selected Member to browse the hierarchy and select a specific parent member.
    
    **Note**: Specifying a parent member is not available if you are connected to Oracle Essbase.
4. Give the new member a solve order.
    
    Sometimes a single cell in your data source can be defined by two different formulas. The solve order defines the precedence given to each formula. Formulas with a lower solve order are solved first. The default solve order is zero.
5. If you are connected to a Microsoft Analysis Services data source, the calculation editor contains a Run before SSAS tick box. Choose this option to execute the Tableau calculation before any Microsoft Analysis Services calculations. For information on connecting to Microsoft Analysis Services data sources, see [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/en-gb/examples_msas.htm)
6. Type or paste an MDX expression into the large white text box.
7. Click Check Formula to verify that the formula is valid.
8. When finished, click OK.

The new member displays in the Data pane either in the Measures area, if you chose \[Measures\] as the parent member, or in the Dimensions area under the specified parent member. You can use the new member just like any other field in the view.