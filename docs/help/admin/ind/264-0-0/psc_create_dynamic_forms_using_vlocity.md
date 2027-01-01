---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 399858941a097b02c17a54de81d9075d34e37ffb568e85c26ec1b30852b8d1f4
title: Create Dynamic Application and Intake Forms Using Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_dynamic_forms_using_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_dynamic_forms_using_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad2bb649440270628e296dcdec2b431aae12caaa0607515218b0a86e3ad0416
description: Create guided application and intake forms for Public Sector constituents that ask questions based on previous responses.
products:
  - Public Sector
release: "264"
---
# Create Dynamic Application and Intake Forms Using Omniscript

Create guided application and intake forms for Public Sector constituents that ask questions based on previous responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98616e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98616e63 ">To create Omniscript forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98616e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

Omniscript, part of the Omnistudio suite of automation services, components, and objects, lets you create complex, dynamic web forms with little or no code. Simply drag interactive elements from a Build panel onto an Omniscript canvas, arrange them as desired, and configure properties that define how the element shows, what it does, and how it works. Elements can include a wide array of question input types as well as Omnistudio Data Mappers, which draw on data from your Public Sector org, and other actions and functions. Omniscripts can even include other Omniscripts. Use Omniscripts to create guided user experiences including application and intake forms for licenses, permits, services, benefits, and grants.

Here’s an example of how to create an Omniscript form that conditionally shows a question based on an applicant's response to a previous question.

1. From the App Launcher, find and select **Omnistudio**.
2. From the app navigation menu, select **Omniscripts**.
3. Click **New**.
4. Enter a Name, Type, Language, and Subtype for the Omniscript.
5. Expand Step 1 and drag a **Radio** element from the Inputs section of the Build panel onto the page. Name it BusinessLegalStructure.
6. In the Properties panel, for Field Label, enter What is your business’s legal structure?.
7. Under Options, add these value-label pairs.
    
     
    | Value | Label |
    | --- | --- |
    | Corporation | Corporation |
    | Nonprofit | Not for profit |
    | Partnership | Partnership |
    | Unknown | I don’t know |
8. Drag a **Formula** element onto the page and name it exprShowBusinessLegalStructureCorporationType.
9. In the Properties panel, for Expression, enter CONTAINS(%BusinessLegalStructure%, "Corporation").
10. Drag a **Radio** element onto the page and name it BusinessLegalStructureCorporationType.
11. In the Properties panel, under Conditional View, select **Show element if true** and define the condition **exprShowBusinessLegalStructureCorporationType** is **Equal To** true.
12. Preview your form.

#### See Also

- [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)
- [Omniscript Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_best_practices_8368.htm&type=5&language=en_US)